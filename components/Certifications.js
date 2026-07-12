import { certifications } from "@/lib/config";
import Sticker from "./Sticker";

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 scroll-mt-24">
      <p className="font-mono text-xs uppercase tracking-widest text-pink-deep font-bold mb-2">Certifications</p>
      <h2 className="font-display font-bold text-4xl mb-10">certifications</h2>

      <div className="grid sm:grid-cols-2 gap-5">
        {certifications.map((c) => (
          <div key={c.name} className="pop-card p-6 flex items-center justify-between gap-4">
            <div>
              <h3 className="font-display font-semibold">{c.name}</h3>
              <p className="text-sm text-ink-soft mt-1">{c.org}</p>
            </div>
            <Sticker color={c.status === "Ongoing" ? "mustard" : "leaf"}>{c.status}</Sticker>
          </div>
        ))}
      </div>
    </section>
  );
}
