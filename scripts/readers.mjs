import { mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { load } from "cheerio";
import Turndown from "turndown";

const converter = new Turndown({ headingStyle: "atx", codeBlockStyle: "fenced" });
converter.keep(["table"]);
const map = load(await readFile("out/sitemap.xml"), { xml: true });
const outputs = ["out", ".next/output/static"].filter(dir => existsSync(dir + "/sitemap.xml"));
for (const dir of outputs) await mkdir(dir + "/read", { recursive: true });
for (const loc of map("loc")) {
  const url = new URL(map(loc).text());
  const slug = url.pathname.slice(1);
  const $ = load(await readFile("out/" + (slug || "index") + ".html"));
  const main = $("main");
  if (!main.find("h1").length) throw new Error(url.href);
  main.find("a[href^='mailto:']").closest("li").remove();
  main.find("svg,script,style,button,source,[hidden],[aria-hidden=true],img[alt='']").remove();
  main.find("ul:has(:header),ol:has(:header),li:has(:header)").each((_, el) => { el.name = "div"; });
  main.find("*").each((_, el) => {
    for (const key of Object.keys(el.attribs)) {
      if (key === "href" || key === "src") $(el).attr(key, new URL(el.attribs[key], url).href);
      else if (!["alt", "id", "scope", "lang"].includes(key)) $(el).removeAttr(key);
    }
  });
  $("head").children().not("title,link[rel=canonical],meta[charset]").remove();
  $("body").removeAttr("class").empty().append(main);
  const md = converter.turndown(main.html()) + `\n\n[Source](${url})\n`;
  for (const dir of outputs) {
    const prefix = dir + "/read/page-" + slug;
    await writeFile(prefix + ".html", $.html());
    await writeFile(prefix + ".md", md);
  }
}
