import { base } from "../data/site";
export default function robots() {
  return {
    rules: process.env.SITE_URL
      ? { userAgent: "*", allow: "/" }
      : { userAgent: "*", disallow: "/" },
    sitemap: base + "/sitemap.xml",
  };
}
