import type { BlogPost } from "@/data/blog";

/** Search titles, descriptions, categories and tags; every word must match. */
export function filterBlogPosts(posts: BlogPost[], query: string, category: string): BlogPost[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return posts.filter((post) => {
    const searchable = [post.title, post.excerpt, post.category, ...post.tags].join(" ").toLowerCase();
    return (category === "All" || post.category === category) && terms.every((term) => searchable.includes(term));
  });
}
