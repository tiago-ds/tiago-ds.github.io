import ArcadeIcon from "../assets/project-icons/arcade-icon.svg";
import FrontRowIcon from "../assets/project-icons/front-row-icon.svg";
import GithubIoIcon from "../assets/project-icons/github-io-icon.webp";
import MarquinhosIcon from "../assets/project-icons/marquinhos-icon.png";
import MasterBallIcon from "../assets/project-icons/master-ball-icon.png";
import PokequizIcon from "../assets/project-icons/poke-quiz-icon.svg";

export type Project = {
	description: string;
	icon: string;
	/* Rendered height of the icon in px. Defaults to 104. */
	iconSize?: number;
	/* Omitted for a private repo, so no CODE button shows. */
	github?: string;
	/* The hosted site. Omitted when there is none, so no LIVE button shows. */
	live?: string;
	/* This very site, which gets a "You are here" chip instead of LIVE. */
	isThisSite?: boolean;
	name: string;
	year: string;
};

// Newest to oldest.
export const projects: Array<Project> = [
	{
		description:
			"Live music, read like a setlist: what an artist will probably play tonight, how their shows change over the years, and which songs you have already heard live, from setlist.fm data.",
		icon: FrontRowIcon,
		github: "https://github.com/tiago-ds/front-row",
		live: "https://frontrow.tiago-campelo.dev",
		name: "Front Row",
		year: "2026",
	},
	{
		description:
			"Small browser games, quick to play and share: name a chord in six guesses, hold a button for an exact time with no timer, or play party games on a shared screen.",
		icon: ArcadeIcon,
		github: "https://github.com/tiago-ds/arcade",
		live: "https://tiago-campelo.dev/arcade/",
		name: "Arcade",
		year: "2026",
	},
	{
		description:
			"An Angular app that quizzes users on Pokémon trivia, testing their knowledge of the Pokémon universe in a fun and interactive way.",
		icon: PokequizIcon,
		github: "https://github.com/tiago-ds/poke-quiz-ui",
		live: "https://tiago-campelo.dev/poke-quiz-ui/",
		name: "Poke Quiz",
		year: "2025",
	},
	{
		description:
			"This website. Built with React and TypeScript to showcase my portfolio and projects.",
		icon: GithubIoIcon,
		github: "https://github.com/tiago-ds/tiago-ds.github.io",
		isThisSite: true,
		name: "tiago-ds.github.io",
		year: "2025",
	},
	{
		description:
			"A React training project to search, view details and favorite Pokémon using the PokéAPI.",
		icon: MasterBallIcon,
		github: "https://github.com/tiago-ds/pokemon-favoriter",
		live: "https://pokemon-favoriter.vercel.app",
		name: "Pokémon Favoriter",
		year: "2024",
	},
	{
		description:
			"A Discord bot in JavaScript that manages messages, links and permissions, welcomes people and adds some “love” to the server.",
		icon: MarquinhosIcon,
		github: "https://github.com/Devaneios/MarquinhosBOT",
		name: "Marquinhos Bot",
		year: "2020",
	},
];
