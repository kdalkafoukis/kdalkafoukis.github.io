import { getCollection } from "astro:content";

// All projects as card props, in the order they should be listed.
export default async function getProjects() {
  const entries = await getCollection("projects");
  return entries
    .sort(
      (a, b) =>
        (a.data.order ?? Infinity) - (b.data.order ?? Infinity) ||
        a.id.localeCompare(b.id),
    )
    .map((entry) => ({
      title: entry.data.title,
      desc: entry.data.description,
      img: entry.data.heroImage,
      url: `/projects/${entry.id}/`,
    }));
}
