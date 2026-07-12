import Link from "next/link";
import { getAllPosts } from "@/lib/content";
import Sticker from "@/components/Sticker";

export const metadata = { title: "Blog" };

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <section className="py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-pink-deep font-bold mb-2">Writing</p>
      <h1 className="font-display font-bold text-4xl mb-3">blog</h1>
      <p className="text-ink-soft max-w-xl mb-10">
        Add a new post by dropping a markdown file into <code className="font-mono text-xs bg-pink-soft px-1.5 py-0.5 rounded">content/blog</code>.
      </p>

      {posts.length === 0 ? (
        <div className="pop-card p-8 font-mono text-sm text-ink-soft text-center">
          No posts yet — add a .md file to content/blog/
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="pop-card p-6 flex flex-col">
              <p className="font-mono text-xs text-ink-soft mb-2">
                {new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                {post.readTime ? ` · ${post.readTime}` : ""}
              </p>
              <h2 className="font-display font-semibold text-lg mb-2">{post.title}</h2>
              <p className="text-sm text-ink-soft flex-1">{post.excerpt}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {(post.tags || []).map((t) => (
                  <Sticker key={t} color={post.coverColor || "pink"}>{t}</Sticker>
                ))}
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
