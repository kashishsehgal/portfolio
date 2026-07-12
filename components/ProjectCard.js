import Image from "next/image";
import Sticker from "./Sticker";

const colorCycle = ["pink", "leaf", "mustard", "sky"];

export default function ProjectCard({ project, index = 0 }) {
  const color = colorCycle[index % colorCycle.length];

  return (
    <div className="pop-card overflow-hidden flex flex-col">
      <div className="relative w-full aspect-[4/3] border-b-2 border-ink bg-ink/5">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center font-mono text-xs text-ink-soft">
            add image
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display font-semibold text-lg">{project.title}</h3>
        <p className="text-sm text-ink-soft mt-2 flex-1">{project.description}</p>

        <div className="flex flex-wrap gap-2 mt-4">
          {(project.tags || []).map((t) => (
            <Sticker key={t} color={color}>{t}</Sticker>
          ))}
        </div>

        <div className="flex gap-2 mt-5">
          {project.pdfUrl && (
            <a href={project.pdfUrl} target="_blank" rel="noopener" className="btn btn-solid text-[11px] px-4 py-2">
              PDF
            </a>
          )}
          {project.pptUrl && (
            <a href={project.pptUrl} target="_blank" rel="noopener" className="btn text-[11px] px-4 py-2">
              PPT
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener" className="btn text-[11px] px-4 py-2">
              GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
