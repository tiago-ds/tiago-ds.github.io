// The experiments on /secret. The games there come from the arcade, see arcade.ts.

import type { IconName } from "../components/shared/Icon";

export type HiddenProject = {
	description: string;
	/* An icon from components/shared/Icon. */
	icon: IconName;
	/* Omitted for a private repo, so no dead link is rendered. */
	github?: string;
	/* Omitted until it is hosted somewhere playable. */
	url?: string;
	name: string;
	year: string;
};

export const hiddenProjects: Array<HiddenProject> = [
	{
		description:
			"A simple web application that implements the A* algorithm in a graph visualization, making it a good tool for understanding pathfinding.",
		github: "https://github.com/tiago-ds/mini-waze",
		icon: "signpost-split",
		name: "Mini Waze",
		url: "https://tiago-campelo.dev/mini-waze/",
		year: "2025",
	},
	{
		description:
			"Coursework for Computer Graphics at UFPE — a set of small JavaScript programs working through rasterisation, transforms and colour.",
		github: "https://github.com/tiago-ds/Projetos-PG",
		icon: "triangle",
		name: "Projetos PG",
		url: "https://tiago-campelo.dev/Projetos-PG/",
		year: "2024",
	},
	{
		description:
			"Particle systems, fireworks and steering behaviours built while following the Coding Train, with my own ideas mixed in.",
		github: "https://github.com/tiago-ds/P5Js-Experiments",
		icon: "stars",
		name: "p5.js Experiments",
		url: "https://tiago-campelo.dev/P5Js-Experiments/",
		year: "2022",
	},
	{
		description:
			"A gallery for a computational creativity course, using song measurements to pair K-pop imagery with style-transfer experiments automatically, from the companion notebook.",
		github: "https://github.com/tiago-ds/kpopifier",
		icon: "palette",
		name: "Kpopifier",
		url: "https://tiago-campelo.dev/kpopifier-github-io/",
		year: "2022",
	},
];
