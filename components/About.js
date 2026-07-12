import { about } from "@/lib/config";
import Sticker from "./Sticker";

export default function About() {
  return (
    <section id="about" className="py-20 scroll-mt-24">
      <p className="font-mono text-xs uppercase tracking-widest text-pink-deep font-bold mb-2">About</p>
      <h2 className="font-display font-bold text-4xl mb-8">about me</h2>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="pop-card p-7">
          <p className="text-ink-soft leading-relaxed">{about.summary}</p>

          <h3 className="font-display font-semibold text-lg mt-6 mb-3">Skills</h3>
          <div className="flex flex-wrap gap-2">
            {about.skills.map((s) => (
              <Sticker key={s} color="pink">{s}</Sticker>
            ))}
          </div>

          <h3 className="font-display font-semibold text-lg mt-6 mb-3">Interests</h3>
          <div className="flex flex-wrap gap-2">
            {about.interests.map((s) => (
              <Sticker key={s} color="leaf">{s}</Sticker>
            ))}
          </div>
        </div>

        <div className="pop-card p-7">
          <h3 className="font-display font-semibold text-lg mb-4">Education</h3>
          <div className="flex flex-col divide-y divide-dashed divide-ink/20">
            {about.education.map((e) => (
              <div key={e.degree} className="flex justify-between gap-4 py-3">
                <div>
                  <p className="font-display font-medium text-sm">{e.degree}</p>
                  <p className="text-xs text-ink-soft">{e.institute}</p>
                </div>
                <div className="text-right font-mono text-xs text-ink-soft shrink-0">
                  <p>{e.year}</p>
                  <p>{e.score}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
