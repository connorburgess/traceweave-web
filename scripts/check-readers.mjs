import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { load } from "cheerio";
import { marked } from "marked";

const { routes } = JSON.parse(await readFile("vercel.json", "utf8"));
const server = createServer(async (req, res) => {
  try {
    const matches = ({ key, value }) => {
      const pattern = new RegExp("^(?:" + value.replace(/^\(\?i\)/, "") + ")$", value.startsWith("(?i)") ? "i" : "");
      return key in req.headers && pattern.test(req.headers[key]);
    };
    const path = new URL(req.url, "https://traceweave.org").pathname;
    let file = path.endsWith(".txt") ? path : (path === "/" ? "/index" : path) + ".html";
    res.setHeader("Content-Type", file.endsWith(".txt") ? "text/plain" : "text/html");
    for (const rule of routes) {
      const re = new RegExp(rule.src);
      if (!re.test(path) || !rule.methods.includes(req.method) ||
          rule.has?.some(item => !matches(item)) || rule.missing?.some(matches)) continue;
      for (const [key, value] of Object.entries(rule.headers)) res.setHeader(key, value);
      if (rule.dest) file = path.replace(re, rule.dest);
      if (!rule.continue) break;
    }
    res.end(await readFile("out" + file));
  } catch {
    res.writeHead(404).end();
  }
});

await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
const origin = "http://127.0.0.1:" + server.address().port;
async function get(path, accept, agent, type) {
  const res = await fetch(origin + path, { headers: { accept, "user-agent": agent } });
  assert.equal(res.status, 200, path);
  assert.equal(res.headers.get("content-type").split(";")[0], type);
  if (type !== "text/plain") assert.equal(res.headers.get("vary"), "Accept, User-Agent");
  return res.text();
}

function headings(html) {
  const $ = load(html);
  return $(":header").map((_, el) => el.name + " " + $(el).text().replace(/\s+/g, " ").trim()).get();
}

try {
  const guide = await get("/llms.txt", "*/*", "Mozilla/5.0", "text/plain");
  const map = load(await readFile("out/sitemap.xml"), { xml: true });
  const links = Array.from(guide.matchAll(/\]\(([^)]+)\)/g), m => m[1]);
  assert(links.length);
  assert.deepEqual(links.sort(), map("loc").map((_, el) => new URL(map(el).text()).href).get().sort());
  for (const link of links) {
    const { origin, pathname } = new URL(link);
    assert.equal(origin, "https://traceweave.org");
    const source = await readFile("out/" + (pathname.slice(1) || "index") + ".html", "utf8");
    if (pathname === "/") {
      const status = load(source)("footer").text().match(/Experimental \(.*?\)\. Not a standard[^.]*\./);
      assert(status && guide.includes(status[0]));
    }
    const expected = headings(load(source)("main").html());
    assert(expected.length);
    for (const ua of ["Mozilla/5.0", "Googlebot", "Bingbot", "GPTBot", "NotChatGPT-User"]) {
      assert(await get(pathname, "*/*", ua, "text/html") === source, ua);
    }
    assert(await get(pathname, "text/markdown;q=0,text/html", "Mozilla", "text/html") === source);
    const reader = await get(pathname, "*/*", "ChatGPT-User/1.0", "text/html");
    const md = await get(pathname, "text/markdown", "Mozilla", "text/markdown");
    assert.deepEqual(headings(reader), expected);
    assert.deepEqual(headings(marked.parse(md)), expected);
    assert.doesNotMatch(reader + md + guide, /mailto:|[\w.+-]+@[\w.-]+|<script/i);
    console.log(pathname, expected.length, "headings");
  }
} finally {
  server.close();
}
