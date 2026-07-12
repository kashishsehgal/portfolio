import { siteConfig } from "@/lib/config";

export default function Contact() {
  return (
    <section id="contact" className="py-20 scroll-mt-24">
      <p className="font-mono text-xs uppercase tracking-widest text-pink-deep font-bold mb-2">Get in touch</p>
      <h2 className="font-display font-bold text-4xl mb-10">contact</h2>

      <div className="pop-card p-7 grid sm:grid-cols-3 gap-6">
        <a href={`mailto:${siteConfig.email}`} className="group">
          <p className="font-mono text-xs uppercase text-ink-soft mb-1">Email</p>
          <p className="font-display font-medium group-hover:text-pink-deep transition break-all">{siteConfig.email}</p>
        </a>
        <a href={siteConfig.linkedin} target="_blank" rel="noopener" className="group">
          <p className="font-mono text-xs uppercase text-ink-soft mb-1">LinkedIn</p>
          <p className="font-display font-medium group-hover:text-pink-deep transition">Connect on LinkedIn</p>
        </a>
        <a href={siteConfig.github} target="_blank" rel="noopener" className="group">
          <p className="font-mono text-xs uppercase text-ink-soft mb-1">GitHub</p>
          <p className="font-display font-medium group-hover:text-pink-deep transition">View GitHub</p>
        </a>
      </div>
    </section>
  );
}
