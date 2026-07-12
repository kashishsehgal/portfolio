import { experience } from "@/lib/config";

export default function Experience() {
  return (
    <section id="experience" className="py-20 scroll-mt-24">
      <p className="font-mono text-xs uppercase tracking-widest text-pink-deep font-bold mb-2">Experience</p>
      <h2 className="font-display font-bold text-4xl mb-10">where I&apos;ve worked</h2>

      <div className="flex flex-col gap-8">
        {experience.map((job) => (
          <div key={job.role} className="pop-card p-7">
            <div className="flex flex-wrap justify-between gap-3 items-start">
              <div>
                <h3 className="font-display font-semibold text-xl">{job.role}</h3>
                <p className="font-mono text-xs text-ink-soft mt-1">{job.org} · {job.period}</p>
              </div>
              {job.reportUrl && (
                <a href={job.reportUrl} target="_blank" rel="noopener" className="btn btn-solid shrink-0">
                  View Report
                </a>
              )}
            </div>
            <p className="text-ink-soft mt-4 leading-relaxed">{job.summary}</p>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft list-disc pl-5">
              {job.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
