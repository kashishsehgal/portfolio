import { siteConfig } from "@/lib/config";

export default function Hero() {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center py-16 relative">
      <p className="font-mono text-xs uppercase tracking-widest text-pink-deep font-bold mb-4">
        Welcome to my digital brain
      </p>
      <h1 className="font-display font-bold text-5xl sm:text-7xl leading-[0.95]">
        {siteConfig.name}
      </h1>
      <p className="font-display text-2xl sm:text-3xl mt-4 text-ink-soft">
        {siteConfig.role}
      </p>
      <p className="mt-6 max-w-xl text-ink-soft text-base sm:text-lg">
        {siteConfig.tagline}
      </p>

      <div className="flex flex-wrap gap-3 mt-9">
        <a href={siteConfig.resumeUrl} target="_blank" rel="noopener" className="btn btn-solid">
          Resume
        </a>
        <a href={siteConfig.linkedin} target="_blank" rel="noopener" className="btn btn-pink">
          LinkedIn
        </a>
        <a href="#contact" className="btn">
          Contact
        </a>
      </div>
    </section>
  );
}
