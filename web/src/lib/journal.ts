import fs from "fs/promises";
import path from "path";
import { BLOG_POSTS } from "@/data/registry";

const CONTENT_DIR = path.join(process.cwd(), "src/content/journal");

export async function getPostContent(slug: string): Promise<string> {
  try {
    const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
    const content = await fs.readFile(filePath, "utf-8");
    // Strip frontmatter for simple rendering if no MDX parser is present
    return content.replace(/^---[\s\S]*?---/, "").trim();
  } catch (error) {
    console.error(`Error reading MDX for ${slug}:`, error);
    return "";
  }
}

export async function getAllPosts() {
  return BLOG_POSTS;
}
