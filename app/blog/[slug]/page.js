import Link from "next/link";
import { getAllPostSlugs, getPostBySlug } from "@/lib/content";
import Sticker from "@/components/Sticker";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const post = await getPostBySlug(params.slug);
  return { title: post?.title || "Blog post" };
}

export default async function BlogPostPage({ params }) {
  const post = await getPostBySlug(params.slug);
  if (!post) return notFound();

  return (
    <article className="py-20 max-w-2xl mx-auto">
      <Link href="/blog" className="font-mono text-xs uppercase text-ink-soft hover:text-pink-deep transition">
        ← Back to blog
      </Link>

      <p className="font-mono text-xs text-ink-soft mt-6">
        {new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
        {post.readTime ? ` · ${post.readTime}` : ""}
      </p>
      <h1 className="font-display font-bold text-3xl sm:text-4xl mt-2 mb-4">{post.title}</h1>

      <div className="flex flex-wrap gap-2 mb-8">
        {(post.tags || []).map((t) => (
          <Sticker key={t} color={post.coverColor || "pink"}>{t}</Sticker>
        ))}
      </div>

      <div className="prose-blog" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
    </article>
  );
}
