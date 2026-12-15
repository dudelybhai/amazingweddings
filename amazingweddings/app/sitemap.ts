import { articles, services, site } from "@/content/site";
export default function sitemap() {
  return [
    "",
    "/about",
    "/services",
    "/contact",
    "/blog",
    ...services.map((s) => `/service/${s.slug}`),
    ...articles.map((a) => `/blog/${a.slug}`),
  ].map((path) => ({ url: `${site.url}${path}` }));
}
