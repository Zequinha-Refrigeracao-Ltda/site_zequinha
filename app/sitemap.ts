import { base, pages } from "../data/site";
export default function sitemap() {
  return pages.map(([p]) => ({ url: base + "/" + p }));
}
