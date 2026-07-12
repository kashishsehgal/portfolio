import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const projectsDir = path.join(process.cwd(), "content/projects");
const blogDir = path.join(process.cwd(), "content/blog");

function readDir(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".md"));
}

// ---- Projects ----
// Add a new project by dropping a new .md file into content/projects/
// Frontmatter fields: title, description, image, tags (array), date, pdfUrl, pptUrl, githubUrl, featured
export function getAllProjects() {
  return readDir(projectsDir)
    .map((filename) => {
      const slug = filename.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(projectsDir, filename), "utf8");
      const { data } = matter(raw);
      return { slug, ...data };
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

// ---- Blog ----
// Add a new post by dropping a new .md file into content/blog/
// Frontmatter fields: title, date, excerpt, tags (array), coverColor
export function getAllPosts() {
  return readDir(blogDir)
    .map((filename) => {
      const slug = filename.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(blogDir, filename), "utf8");
      const { data } = matter(raw);
      return { slug, ...data };
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

export async function getPostBySlug(slug) {
  const filePath = path.join(blogDir, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const processed = await remark().use(html).process(content);
  return { slug, ...data, contentHtml: processed.toString() };
}

export function getAllPostSlugs() {
  return readDir(blogDir).map((f) => f.replace(/\.md$/, ""));
}
