import { getAllProjects } from "@/lib/content";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const projects = getAllProjects();

  return (
    <section id="projects" className="py-20 scroll-mt-24">
      <p className="font-mono text-xs uppercase tracking-widest text-pink-deep font-bold mb-2">Projects</p>
      <h2 className="font-display font-bold text-4xl mb-3">projects</h2>
      <p className="text-ink-soft max-w-xl mb-10">
        Add a new project any time by dropping a markdown file into <code className="font-mono text-xs bg-pink-soft px-1.5 py-0.5 rounded">content/projects</code> — no code changes needed.
      </p>

      {projects.length === 0 ? (
        <div className="pop-card p-8 font-mono text-sm text-ink-soft text-center">
          No projects yet — add a .md file to content/projects/
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      )}
    </section>
  );
}
