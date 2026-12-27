import { getCollection, type CollectionEntry } from "astro:content";

export type BlogEntry = CollectionEntry<"blog">;

export async function getBlogPosts(): Promise<BlogEntry[]> {
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

/**
 * First image in the MDX body, either an MDX `<img src>` or a markdown `![alt](src)`.
 * Only `/blog/images/...` paths count: the body is authored content, so letting an
 * arbitrary URL through would put an off-site image on a card that claims to be ours.
 */
const bodyImage = /<img\b[^>]*?\bsrc=["'](\/blog\/images\/[^"']+)["']|!\[[^\]]*\]\((\/blog\/images\/[^)\s]+)\)/;

/**
 * Card artwork. Explicit frontmatter wins; otherwise the body's first image is used so a
 * post that documents an event inline still gets a preview instead of the empty hatch.
 */
export function getBlogImage(entry: BlogEntry): string | undefined {
  if (entry.data.image) return entry.data.image;
  const match = bodyImage.exec(entry.body ?? "");
  return match ? (match[1] ?? match[2]) : undefined;
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}
