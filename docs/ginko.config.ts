// The Nuxt PDF docs: Markdown in content/ (home.md and docs/), the frame from @lupinum/ginko-docs.
// The site reads only files; it never asks the Ginko platform.
import { defineSite } from "@lupinum/ginko";
import { components, docsCollection, docsHome } from "@lupinum/ginko-docs/config";
import site from "./site.json" with { type: "json" };

export default defineSite({
  name: site.name,
  url: site.url,
  timeZone: "Europe/Vienna",
  week: { firstDay: "mo", workdays: ["mo", "tu", "we", "th", "fr"] },
  locales: ["en"],
  currency: "EUR",
  seo: {
    description: site.description,
    color: "#00dc82",
    image: "/og.png",
  },
  agents: { description: "Use this site to author and render PDF documents with Nuxt PDF." },
  linkCheck: { anchors: "error" },
  // playground: app/pages/playground.vue, an app page with no content entry.
  pages: { home: "/", playground: "/playground" },
  entries: { docs: "/docs/[slug]" },
  components,
  studio: { id: "nuxt-pdf-docs", bricks: [] },
  bricks: { home: docsHome(), docs: docsCollection() },
});
