import { projects, type Project } from "../data/projects";

import "./projects.css";

interface IProjectCard {
	project: Project;
}

const ProjectCard: React.FC<IProjectCard> = ({ project }) => {
	const iconSize = project.iconSize ?? 104;

	return (
		<article className="project-card bg-card">
			<div className="project-card-media bg-card-alt">
				{/* Decorative: the title right below already names the project. */}
				<img
					src={project.icon}
					alt=""
					style={{ height: iconSize }}
					className={project.iconRound ? "rounded-full" : undefined}
				/>
			</div>

			<div className="project-card-body">
				<div className="project-card-header">
					<h3 className="font-title text-title">{project.name}</h3>
					<span className="project-year">{project.year}</span>
				</div>

				<p className="project-card-description text-regular">
					{project.description}
				</p>

				<div className="project-card-actions">
					{project.isThisSite && (
						<span className="project-button project-button-here bg-sun">
							You are here
						</span>
					)}
					{project.live && (
						<a
							className="project-button project-button-live"
							href={project.live}
							target="_blank"
							rel="noopener noreferrer"
						>
							Live <span aria-hidden="true">↗</span>
							<span className="sr-only">
								{`: ${project.name} (opens in a new tab)`}
							</span>
						</a>
					)}
					<a
						className="project-button project-button-code"
						href={project.github}
						target="_blank"
						rel="noopener noreferrer"
					>
						Code
						<span className="sr-only">
							{`: ${project.name} on GitHub (opens in a new tab)`}
						</span>
					</a>
				</div>
			</div>
		</article>
	);
};

export default function ProjectsSection() {
	return (
		<section
			id="projects"
			aria-labelledby="projects-title"
			className="projects-section mx-auto w-full max-w-[var(--container-content)]"
		>
			<h2 id="projects-title" className="font-title text-title">
				Projects
			</h2>
			<div className="projects-grid">
				{projects.map((project) => (
					<ProjectCard key={project.name} project={project} />
				))}
			</div>
		</section>
	);
}
