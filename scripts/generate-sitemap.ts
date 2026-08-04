import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildSitemapXml } from "../src/lib/sitemap-xml";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "sitemap.xml");
const xml = buildSitemapXml();
writeFileSync(out, xml, "utf8");
console.log(`Wrote ${out} (${xml.length} bytes)`);
