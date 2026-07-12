import { siteConfig } from "@/lib/config";

export default function ResumeSection() {
  return (
    <section id="resume" className="py-20 scroll-mt-24">
      <p className="font-mono text-xs uppercase tracking-widest text-pink-deep font-bold mb-2">Resume</p>
      <h2 className="font-display font-bold text-4xl mb-6">resume</h2>

      <div className="pop-card p-7">
        <p className="text-ink-soft mb-5">
          Drop your PDF into <code className="font-mono text-xs bg-pink-soft px-1.5 py-0.5 rounded">public/resume/resume.pdf</code> to activate the preview and download button below.
        </p>
        <div className="flex gap-3 mb-6">
          <a href={siteConfig.resumeUrl} download className="btn btn-solid">Download Resume</a>
          <a href={siteConfig.resumeUrl} target="_blank" rel="noopener" className="btn">Open in New Tab</a>
        </div>
        <div className="w-full aspect-[8.5/11] max-w-md border-2 border-ink rounded-card overflow-hidden bg-ink/5">
          <iframe src={siteConfig.resumeUrl} title="Resume preview" className="w-full h-full" />
        </div>
      </div>
    </section>
  );
}
