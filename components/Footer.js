import { siteConfig } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="border-t-2 border-ink mt-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 font-mono text-xs text-ink-soft text-center">
        {siteConfig.name} — built with Next.js and Tailwind CSS. Projects and blog posts update by adding markdown files.
      </div>
    </footer>
  );
}
