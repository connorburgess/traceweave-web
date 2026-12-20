#!/usr/bin/env node
/**
 * Content, source-traceability, and honesty verification script.
 *
 * Fails if:
 *  1. Any GitHub spec link, SourceLink path, or content markdown spec reference
 *     does not exist in the public specification checkout.
 *  2. Any registered numerical claim in src/data/facts.ts is missing from its
 *     cited file in the public specification checkout.
 *  3. Any {{fact:...}} or {{code:...}} reference in content/*.md points to an
 *     unknown key in FACT_VALUES.
 *  4. Any forbidden phrase, absolute home-directory path, personal email, or
 *     AI-attribution trailer appears in tracked files.
 *  5. Any numeric figure displayed in a page component or content markdown file
 *     is not accounted for in either CITED_FACTS or the small allowlist of
 *     non-metric UI/structural numbers (such as 404, 1.0, CSS sizes, or
 *     section/step indices).
 *  6. The coverage page's profile rows disagree with the "Profiles and maturity"
 *     section of the specification index.
 */

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { marked } from "marked";
import YAML from "yaml";

const REPO_ROOT = process.cwd();
const SPEC_BLOB_PREFIX =
  "https://github.com/connorburgess/traceweave-spec/blob/main/";

function parseArgs(argv) {
  let specDir = process.env.TRACEWEAVE_SPEC_DIR || "";
  for (let i = 2; i < argv.length; i += 1) {
    if (argv[i] === "--spec-dir" && argv[i + 1]) {
      specDir = argv[i + 1];
      i += 1;
    }
  }
  if (!specDir) {
    const sibling = path.resolve(REPO_ROOT, "..", "traceweave-spec-public-wt");
    if (fs.existsSync(sibling)) {
      specDir = sibling;
    }
  }
  return { specDir };
}

function walkFiles(dir, extensions, ignoreDirs = new Set()) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignoreDirs.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, extensions, ignoreDirs));
    } else if (extensions.has(path.extname(entry.name))) {
      results.push(full);
    }
  }
  return results;
}

const ALLOWED_COPYRIGHT_NAMES = new Set([
  "Seatbelt Labs",
  "Traceweave contributors",
]);

const ALLOWED_EXTERNAL_HOSTS = new Set([
  "127.0.0.1",
  "traceweave.org",
  "docs.traceweave.org",
  "shelf.traceweave.org",
  "github.com",
  "seatbeltlabs.com",
  "schema.org",
  "creativecommons.org",
  "www.apache.org",
  "www.w3.org",
  "www.googletagmanager.com",
  "www.clarity.ms",
  "static.cloudflareinsights.com",
]);

const ALLOWED_EMAILS = new Set(["connor@seatbeltlabs.com"]);

const ALLOWED_EMAIL_FILES = new Set([
  path.join("content", "pages", "about.md"),
  path.join("content", "site", "footer.md"),
]);

const FORBIDDEN_PATTERNS = [
  { label: 'forbidden phrase "proves ownership"', regex: /\bproves?\s+ownership\b/i },
  { label: 'forbidden phrase "proof of ownership"', regex: /\bproof\s+of\s+ownership\b/i },
  { label: 'forbidden claim "protects your work"', regex: /\bprotects?\s+your\s+work\b/i },
  { label: 'forbidden word "protects"', regex: /\bprotects\b/i },
  { label: 'forbidden phrase "detects plagiarism"', regex: /\bdetects?\s+plagiarism\b/i },
  { label: 'forbidden word "guarantee"', regex: /\bguarantees?\b|\bguaranteed\b|\bguaranteeing\b/i },
  { label: 'forbidden word "tamper-proof"', regex: /\btamper[\s-]?proof\b/i },
  { label: 'forbidden entity label "nonprofit"', regex: /\bnon[\s-]?profit\b/i },
  { label: 'forbidden entity label "foundation"', regex: /\bfoundation\b/i },
  { label: 'litigation/DRM framing ("DRM")', regex: /\bDRM\b/ },
  { label: 'litigation framing ("infringement")', regex: /\binfringement\b/i },
  {
    label: "absolute home-directory path",
    regex: /\/Users\/[A-Za-z0-9._-]+|\/home\/[A-Za-z0-9._-]+|[A-Za-z]:\\Users\\[A-Za-z0-9._-]+/,
  },
  {
    label: "AI attribution or generator credit",
    regex: /\bco-authored-by\b|\bgenerated\s+by\s+(claude|chatgpt|gpt|gemini|copilot|cursor|codex)\b/i,
  },
  {
    label: "JSON-LD Organization entity claim",
    regex: /"@type"\s*:\s*"Organization"/,
  },
];

function extractCitedFacts(factsSource) {
  const startIdx = factsSource.indexOf("export const CITED_FACTS");
  if (startIdx === -1) {
    throw new Error("Could not locate CITED_FACTS in src/data/facts.ts");
  }
  const block = factsSource.slice(startIdx);
  const arrayStart = block.indexOf("= [");
  const arrayEnd = block.indexOf("\n];", arrayStart);
  if (arrayStart === -1 || arrayEnd === -1) {
    throw new Error("Could not parse CITED_FACTS array bounds in src/data/facts.ts");
  }
  const literal = block.slice(arrayStart + 2, arrayEnd + 2);
  const facts = new Function(`"use strict"; return (${literal});`)();
  if (!Array.isArray(facts) || !facts.length) {
    throw new Error("CITED_FACTS did not evaluate to a non-empty array");
  }
  return facts;
}

function extractFactKeys(factsSource) {
  const startIdx = factsSource.indexOf("export const FACT_VALUES");
  if (startIdx === -1) {
    throw new Error("Could not locate FACT_VALUES in src/data/facts.ts");
  }
  const endIdx = factsSource.indexOf("\n};", startIdx);
  if (endIdx === -1) {
    throw new Error("Could not parse FACT_VALUES bounds in src/data/facts.ts");
  }
  const block = factsSource.slice(startIdx, endIdx);
  const keys = new Set();
  for (const m of block.matchAll(/^\s*(?:"([^"]+)"|([A-Za-z0-9_]+))\s*:/gm)) {
    keys.add(m[1] ?? m[2]);
  }
  return keys;
}

function collectNumericTokens(text) {
  // Match numbers (integers, comma-grouped thousands, decimals, percentages)
  // outside identifiers like M2.5, UC-1, draft-1, e-img-f-2, etc.
  const tokens = new Set();
  const matches = text.matchAll(/(?<![A-Za-z0-9._-])(\d+(?:,\d{3})*(?:\.\d+)?%?)(?![A-Za-z0-9._-])/g);
  for (const m of matches) {
    tokens.add(m[1]);
  }
  return tokens;
}

function stripNonVisibleTsx(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/\/\/.*$/gm, " ")
    .replace(/^\s*import\s+.*$/gm, " ")
    .replace(/style=\{\{[^}]*\}\}/g, " ")
    .replace(/className="[^"]*"/g, " ");
}

function stripMarkdownControlTokens(source) {
  // Remove {{fact:...}}, {{code:...}}, {{source:...}}, and (spec:...) tokens
  // so raw numeric literals inside prose are verified separately.
  return source
    .replace(/\{\{(?:fact|code|source):[^}]+\}\}/g, " ")
    .replace(/\(spec:[^)]+\)/g, " ")
    .replace(/^\s*(?:sourcePath|anchor|href|canonical|id|type|columns):\s*.*$/gm, " ");
}

// The coverage page's profile rows must agree with the "Profiles and maturity"
// section of the specification index: every profile the page marks as
// supported ("active") must be in that section's table, every profile in the
// table must be marked supported on the page, and any other profile the page
// lists must be named in the section's text but not in its table.
const COVERAGE_HEADING = "## Profiles and maturity";

function checkCoverageAgainstIndex(indexText) {
  const errors = [];
  const start = indexText.indexOf(`\n${COVERAGE_HEADING}\n`);
  if (start === -1) {
    return [
      `docs/index.md in spec checkout has no "${COVERAGE_HEADING}" section, which the coverage page relies on`,
    ];
  }
  const rest = indexText.slice(start + COVERAGE_HEADING.length + 2);
  const end = rest.search(/^## /m);
  const sectionText = end === -1 ? rest : rest.slice(0, end);
  const lines = sectionText.split(/\r?\n/);
  const tableText = lines.filter((l) => l.trimStart().startsWith("|")).join("\n");
  const proseText = lines.filter((l) => !l.trimStart().startsWith("|")).join("\n");
  const tableIds = new Set([...tableText.matchAll(/`([a-z0-9-]+)`/g)].map((m) => m[1]));

  const coverageRel = path.join("content", "pages", "coverage.md");
  const coverageSource = fs.readFileSync(path.join(REPO_ROOT, coverageRel), "utf8");
  const frontMatter = coverageSource.match(/^---\n([\s\S]*?)\n---/);
  const sections = frontMatter ? YAML.parse(frontMatter[1])?.sections ?? [] : [];
  const matrix = sections.find((s) => s.type === "coverage-matrix");
  if (!matrix) {
    return [`${coverageRel}: no coverage-matrix section found`];
  }

  const pageActive = new Set();
  for (const row of matrix.rows) {
    for (const id of String(row.profiles).split(",").map((p) => p.trim()).filter(Boolean)) {
      if (row.statusTone === "active") {
        pageActive.add(id);
        if (!tableIds.has(id)) {
          errors.push(
            `${coverageRel}: "${row.kind}" marks ${id} as supported, but it is not in the "${COVERAGE_HEADING}" table of the spec index`
          );
        }
      } else if (tableIds.has(id)) {
        errors.push(
          `${coverageRel}: "${row.kind}" marks ${id} as "${row.status}", but the spec index lists it in the "${COVERAGE_HEADING}" table`
        );
      } else if (!proseText.includes(`\`${id}\``)) {
        errors.push(
          `${coverageRel}: "${row.kind}" lists ${id}, but the "${COVERAGE_HEADING}" section of the spec index does not mention it`
        );
      }
    }
  }
  for (const id of tableIds) {
    if (!pageActive.has(id)) {
      errors.push(
        `spec index "${COVERAGE_HEADING}" table lists ${id}, but ${coverageRel} does not mark it as supported`
      );
    }
  }
  return errors;
}

function main() {
  const { specDir } = parseArgs(process.argv);
  const errors = [];

  if (!specDir || !fs.existsSync(specDir)) {
    console.error(
      "FAIL: Public specification checkout not found. Pass --spec-dir <path> or set TRACEWEAVE_SPEC_DIR."
    );
    process.exit(1);
  }

  const ignoreDirs = new Set([
    "node_modules",
    ".next",
    "out",
    ".git",
    ".spec-checkout",
    "LICENSES",
  ]);
  const textExts = new Set([".ts", ".tsx", ".mjs", ".js", ".css", ".md", ".yml", ".yaml"]);
  const allFiles = walkFiles(REPO_ROOT, textExts, ignoreDirs);

  // 1. Forbidden phrases, absolute home paths, emails, AI credits, and copyright/name allow-list.
  const selfRel = path.join("scripts", "check-content.mjs");
  const copyrightRe = /(?:©|Copyright)\s+\d{4}\s+([^·.\n<"]+)/g;
  const emailRe = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;
  for (const file of allFiles) {
    const rel = path.relative(REPO_ROOT, file);
    if (rel === selfRel) continue;
    const content = fs.readFileSync(file, "utf8");
    const lines = content.split(/\r?\n/);
    for (let idx = 0; idx < lines.length; idx += 1) {
      const line = lines[idx];
      for (const rule of FORBIDDEN_PATTERNS) {
        if (rule.regex.test(line)) {
          errors.push(`${rel}:${idx + 1}: ${rule.label} -> ${line.trim()}`);
        }
      }
      emailRe.lastIndex = 0;
      let em;
      while ((em = emailRe.exec(line)) !== null) {
        const addr = em[0].toLowerCase();
        if (!ALLOWED_EMAILS.has(addr)) {
          errors.push(`${rel}:${idx + 1}: disallowed email address "${em[0]}"`);
        } else if (!ALLOWED_EMAIL_FILES.has(rel)) {
          errors.push(
            `${rel}:${idx + 1}: allowed email address "${em[0]}" is only permitted on the About page and in the footer`
          );
        }
      }
      copyrightRe.lastIndex = 0;
      let cm;
      while ((cm = copyrightRe.exec(line)) !== null) {
        const holder = cm[1].trim();
        if (!holder || holder === '{" "}') continue;
        if (!ALLOWED_COPYRIGHT_NAMES.has(holder)) {
          errors.push(
            `${rel}:${idx + 1}: unlisted copyright holder "${holder}" (allowed: ${[...ALLOWED_COPYRIGHT_NAMES].join(", ")})`
          );
        }
      }
      if (/seatbelt labs/i.test(line)) {
        const isFooterContent = rel === path.join("content", "site", "footer.md");
        const isAboutContent = rel === path.join("content", "pages", "about.md");
        const footerValid =
          isFooterContent &&
          /maintainerName:\s*SEATBELT LABS/.test(content) &&
          /maintainerHref:\s*https:\/\/seatbeltlabs\.com/.test(content) &&
          /copyrightLine:\s*© 2026 Seatbelt Labs/.test(content);
        const aboutValid =
          isAboutContent &&
          /maintainedByLabel:\s*Maintained by/.test(content) &&
          /maintainedByName:\s*SEATBELT LABS/.test(content) &&
          /maintainedByHref:\s*https:\/\/seatbeltlabs\.com/.test(content);
        if (!footerValid && !aboutValid) {
          errors.push(
            `${rel}:${idx + 1}: "Seatbelt Labs" / "SEATBELT LABS" is permitted only in the footer credit and the About page "Maintained by" line`
          );
        }
      }
    }
  }

  // 1b. Check external URLs in src/ and content/ against ALLOWED_EXTERNAL_HOSTS and forbid tracking params.
  const urlFiles = [
    ...walkFiles(path.join(REPO_ROOT, "src"), new Set([".ts", ".tsx"])),
    ...walkFiles(path.join(REPO_ROOT, "content"), new Set([".md"])),
  ];
  const urlRe = /https?:\/\/[^\s"'`)<>]+/g;
  for (const file of urlFiles) {
    const rel = path.relative(REPO_ROOT, file);
    const content = fs.readFileSync(file, "utf8");
    let m;
    while ((m = urlRe.exec(content)) !== null) {
      const rawUrl = m[0].replace(/[.,;]+$/, "");
      if (rawUrl.includes("${")) continue;
      try {
        const parsed = new URL(rawUrl);
        if (!ALLOWED_EXTERNAL_HOSTS.has(parsed.hostname)) {
          errors.push(`${rel}: disallowed external host "${parsed.hostname}" in ${rawUrl}`);
        }
        for (const key of parsed.searchParams.keys()) {
          if (/^utm_|^ref$|^fbclid$|^gclid$/i.test(key)) {
            errors.push(`${rel}: tracking parameter "${key}" in ${rawUrl}`);
          }
        }
      } catch {
        errors.push(`${rel}: malformed URL "${rawUrl}"`);
      }
    }
  }

  // 2. Collect every cited spec path across src/ and content/ files.
  const srcFiles = walkFiles(path.join(REPO_ROOT, "src"), new Set([".ts", ".tsx"]));
  const contentFiles = walkFiles(path.join(REPO_ROOT, "content"), new Set([".md"]));
  const citedPaths = new Map();

  const recordPath = (rawPath, fromFile) => {
    const clean = rawPath.split("|")[0].replace(/^\/+/, "").trim();
    if (!clean) return;
    if (!citedPaths.has(clean)) citedPaths.set(clean, new Set());
    citedPaths.get(clean).add(fromFile);
  };

  const escapedPrefix = SPEC_BLOB_PREFIX.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const fullUrlRe = new RegExp(`${escapedPrefix}([^"'\\s)\\x60]+)`, "g");
  const specUrlCallRe = /specUrl\(\s*["']([^"']+)["']/g;
  const tsSourcePathPropRe = /sourcePath:\s*["']([^"']+)["']/g;
  const sourceLinkPathRe = /<SourceLink[^>]*\bpath=["']([^"']+)["']/g;

  for (const file of srcFiles) {
    const rel = path.relative(REPO_ROOT, file);
    const content = fs.readFileSync(file, "utf8");
    for (const re of [fullUrlRe, specUrlCallRe, tsSourcePathPropRe, sourceLinkPathRe]) {
      re.lastIndex = 0;
      let match;
      while ((match = re.exec(content)) !== null) {
        recordPath(match[1], rel);
      }
    }
  }

  const mdSourcePathPropRe = /^\s*sourcePath:\s*["']?([^"'\s\n]+)["']?/gm;
  const mdSourceTokenRe = /\{\{source:([^}]+)\}\}/g;
  const mdSpecHrefRe = /(?:href:\s*|]\()spec:([^)\s\n]+)/g;

  for (const file of contentFiles) {
    const rel = path.relative(REPO_ROOT, file);
    const content = fs.readFileSync(file, "utf8");
    for (const re of [fullUrlRe, mdSourcePathPropRe, mdSourceTokenRe, mdSpecHrefRe]) {
      re.lastIndex = 0;
      let match;
      while ((match = re.exec(content)) !== null) {
        recordPath(match[1], rel);
      }
    }
  }

  if (citedPaths.size === 0) {
    errors.push("No cited specification paths found under src/ or content/.");
  }

  for (const [citation, refs] of citedPaths.entries()) {
    const [specRelPath, anchor] = citation.split("#");
    const fullSpecPath = path.join(specDir, specRelPath);
    if (!fs.existsSync(fullSpecPath)) {
      errors.push(
        `Missing cited spec path "${specRelPath}" (referenced by ${[...refs].join(", ")})`
      );
      continue;
    }
    if (!anchor || !specRelPath.endsWith(".md")) continue;
    // Citations use plain-text headings. Parse Markdown to exclude fenced examples.
    const tokens = marked.lexer(fs.readFileSync(fullSpecPath, "utf8"));
    const found = tokens.some((token) => {
      if (token.type !== "heading") return false;
      const slug = token.text.toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, "").replace(/ /g, "-");
      return slug === anchor;
    });
    if (!found) {
      errors.push(`Missing cited spec heading "${citation}" (referenced by ${[...refs].join(", ")})`);
    }
  }

  // 3. Verify every registered numerical claim in src/data/facts.ts exists in its cited spec file,
  //    and verify every {{fact:...}} / {{code:...}} token in content/ exists in FACT_VALUES.
  const factsPath = path.join(REPO_ROOT, "src", "data", "facts.ts");
  const factsSource = fs.readFileSync(factsPath, "utf8");
  const citedFacts = extractCitedFacts(factsSource);
  const factKeys = extractFactKeys(factsSource);
  const verifiedNumberTokens = new Set();
  let checkedNumbers = 0;

  for (const fact of citedFacts) {
    const fullSpecPath = path.join(specDir, fact.sourcePath);
    if (!fs.existsSync(fullSpecPath)) {
      errors.push(`CITED_FACTS "${fact.id}": missing sourcePath "${fact.sourcePath}"`);
      continue;
    }
    const specText = fs.readFileSync(fullSpecPath, "utf8");
    for (const item of fact.numbers) {
      checkedNumbers += 1;
      const displayVal = typeof item === "string" ? item : item.value;
      const needle = typeof item === "string" ? item : item.sourceMatch ?? item.value;
      if (!specText.includes(needle)) {
        errors.push(
          `CITED_FACTS "${fact.id}": token "${needle}" not found in "${fact.sourcePath}"`
        );
      }
      for (const num of displayVal.matchAll(/\d[\d,]*(?:\.\d+)?%?/g)) {
        verifiedNumberTokens.add(num[0]);
      }
    }
  }

  for (const file of contentFiles) {
    const rel = path.relative(REPO_ROOT, file);
    const raw = fs.readFileSync(file, "utf8");
    for (const m of raw.matchAll(/\{\{(?:fact|code):([^}]+)\}\}/g)) {
      const key = m[1].trim();
      if (!factKeys.has(key)) {
        errors.push(`${rel}: unknown fact key "${key}" (not defined in src/data/facts.ts FACT_VALUES)`);
      }
    }
  }

  // 4. Cross-check numeric literals in page components and content/pages/*.md against verified
  //    numbers plus a minimal set of structural/standard identifiers (e.g. RFC 3161, RFC 8785,
  //    CC BY 4.0, Apache 2.0, HTTP 404, section numbers 1–6).
  const STRUCTURAL_NUMBERS = new Set([
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "1.0",
    "2.0",
    "4.0",
    "39",
    "404",
    "3161",
    "8785",
    "17.0.0",
  ]);
  const pageFiles = walkFiles(path.join(REPO_ROOT, "src", "app"), new Set([".tsx"])).filter(
    (f) => f.endsWith("page.tsx") || f.endsWith("not-found.tsx")
  );
  for (const pageFile of pageFiles) {
    const rel = path.relative(REPO_ROOT, pageFile);
    const cleaned = stripNonVisibleTsx(fs.readFileSync(pageFile, "utf8"));
    for (const token of collectNumericTokens(cleaned)) {
      if (!verifiedNumberTokens.has(token) && !STRUCTURAL_NUMBERS.has(token)) {
        errors.push(
          `${rel}: numeric value "${token}" is not backed by an entry in src/data/facts.ts CITED_FACTS`
        );
      }
    }
  }

  const contentPageFiles = walkFiles(path.join(REPO_ROOT, "content", "pages"), new Set([".md"]));
  for (const mdFile of contentPageFiles) {
    const rel = path.relative(REPO_ROOT, mdFile);
    const cleaned = stripMarkdownControlTokens(fs.readFileSync(mdFile, "utf8"));
    for (const token of collectNumericTokens(cleaned)) {
      if (!verifiedNumberTokens.has(token) && !STRUCTURAL_NUMBERS.has(token)) {
        errors.push(
          `${rel}: numeric value "${token}" is not backed by an entry in src/data/facts.ts CITED_FACTS`
        );
      }
    }
  }

  // 5. Ensure required licence instruments exist, and that the
  //    supported-content scope cited on the site is backed by docs/index.md and ROADMAP.md.
  for (const requiredFile of [
    "LICENSE.md",
    "LICENSES/Apache-2.0.txt",
    "LICENSES/CC-BY-4.0.txt",
  ]) {
    if (!fs.existsSync(path.join(REPO_ROOT, requiredFile))) {
      errors.push(`Missing required file: ${requiredFile}`);
    }
  }

  const indexText = fs.readFileSync(path.join(specDir, "docs", "index.md"), "utf8");
  const roadmapText = fs.readFileSync(path.join(specDir, "ROADMAP.md"), "utf8");
  errors.push(...checkCoverageAgainstIndex(indexText));
  if (!roadmapText.includes("## Pilot languages") || !roadmapText.includes("## Later profiles and sequence")) {
    errors.push("ROADMAP.md in spec checkout missing expected pilot-languages or later-profiles sections");
  }

  // 6. Keep protocol names and gate IDs off the home page, ensure no status banner,
  //    and require the plain-text status sentence inside the "Where it stands today" block.
  const homeMdSource = fs.readFileSync(
    path.join(REPO_ROOT, "content", "pages", "home.md"),
    "utf8"
  );
  const homeTsxSource = fs.readFileSync(
    path.join(REPO_ROOT, "src", "app", "page.tsx"),
    "utf8"
  );
  const combinedHome = `${homeMdSource}\n${homeTsxSource}`;
  for (const term of ["DSSE", "in-toto", "RFC 3161", "M0–M5", "M4.", "M3.", "M2.", "UC-1", "status-strip"]) {
    if (combinedHome.includes(term)) {
      errors.push(`home page content: disallowed term "${term}" on the home page`);
    }
  }
  const normalizedHome = homeMdSource.replace(/\s+/g, " ");
  if (
    !normalizedHome.includes("Where it stands today:") ||
    !normalizedHome.includes(
      "Matching for TypeScript and Python is also available, though experimental and not yet evaluated on real-world data."
    )
  ) {
    errors.push(
      'content/pages/home.md: missing required plain-text status sentence in the "Where it stands today" block'
    );
  }

  if (errors.length > 0) {
    console.error(`FAIL: content check found ${errors.length} problem(s):`);
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `PASS: checked ${allFiles.length} files, ${citedPaths.size} cited spec paths, ${checkedNumbers} source-backed figures, ${contentFiles.length} markdown content files, and ${pageFiles.length} page files against the specification checkout.`
  );
}

main();
