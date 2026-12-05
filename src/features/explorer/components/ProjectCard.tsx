import { Project } from "@/types/project";
import { formatDate } from "@/utils/date";

interface Props {
  project: Project
  handleRedirect?: (projectId: string) => void
}

const ProjectCard = ({ project, handleRedirect }: Props) => {

  return (
    <article
      className="flex flex-col gap-6 rounded-2xl bg-[#0D0D0D]  hover:bg-zinc-900/40 transition-colors p-5 duration-200 cursor-pointer"
      onClick={() => handleRedirect?.(project.id)}
    >

      {/* Project info */}
      <div className="flex flex-col gap-2">
        <h3 className="text-base font-medium text-white tracking-tight">
          {project.name ?? "Sin nombre"}
        </h3>

        <p className="text-xs text-white/40">
          Creado {formatDate(project.created_at)}
        </p>
      </div>
    </article>
  );
};

export default ProjectCard;

