import BaseCard from "../components/shared/BaseCard";
import { projects, type Project } from "../data/projects";

import "./projects.css";

interface IProjectCard {
	project: Project;
}

const ProjectCard: React.FC<IProjectCard> = ({ project }) => {
	return (
		<div className="project-card flex flex-col md:flex-row">
			<a
				className="shrink-0"
				href={project.url}
				target="_blank"
				rel="noopener noreferrer"
			>
				<img src={project.icon} alt={`${project.name} icon`} />
			</a>
			<div className="text-content flex min-w-0 flex-col text-left md:ml-5">
				{/* Sibling, not nested: an <a> inside an <a> is invalid HTML. */}
				<div className="header flex flex-row items-baseline gap-2">
					<h3 className="font-title mt-2 text-base font-bold uppercase md:mt-0">
						<a href={project.url} target="_blank" rel="noopener noreferrer">
							{project.name}{" "}
							<span className="text-sm font-bold">{`(${project.year})`}</span>
						</a>
					</h3>
					<a
						href={project.github}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={`${project.name} on GitHub`}
					>
						<i className="bi bi-github" />
					</a>
				</div>
				<p className="font-body mt-0 text-left text-base leading-[1.55]">
					{project.description}
				</p>
			</div>
		</div>
	);
};

export default function ProjectsSection() {
	return (
		<section
			id="projects"
			className="mx-auto w-full max-w-[var(--container-content)] px-6 pb-12 md:pb-24"
		>
			<BaseCard title="Projects" mainCard headingLevel={2}>
				<div className="projects-container mt-4 md:mt-12">
					{projects.map((project) => (
						<ProjectCard key={project.name} project={project} />
					))}
				</div>
			</BaseCard>
		</section>
	);
}
