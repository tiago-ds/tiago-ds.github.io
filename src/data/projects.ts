import GithubIoIcon from "../assets/project-icons/github-io-icon.png";
import MarquinhosIcon from "../assets/project-icons/marquinhos-icon.png";
import MasterBallIcon from "../assets/project-icons/master-ball-icon.png";
import MiniWazeIcon from "../assets/project-icons/mini-waze-icon.svg";
import PokequizIcon from "../assets/project-icons/poke-quiz-icon.png";
import TicTacToeIcon from "../assets/project-icons/tic-tac-toe-icon.png";

export type Project = {
	description: string;
	icon: string;
	/* Rendered height of the icon in px. Defaults to 104. */
	iconSize?: number;
	/* Clips the icon to a circle, for square artwork drawn as a round badge. */
	iconRound?: boolean;
	github: string;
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
			"A simple web application that implements the A* algorithm in a graph visualization, making it a good tool for understanding pathfinding.",
		icon: MiniWazeIcon,
		iconSize: 96,
		github: "https://github.com/tiago-ds/mini-waze",
		live: "https://tiago-ds.github.io/mini-waze/",
		name: "Mini Waze",
		year: "2025",
	},
	{
		description:
			"An Angular app that quizzes users on Pokémon trivia, testing their knowledge of the Pokémon universe in a fun and interactive way.",
		icon: PokequizIcon,
		iconRound: true,
		github: "https://github.com/tiago-ds/poke-quiz-ui",
		live: "https://tiago-ds.github.io/poke-quiz-ui/",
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
			"The classic game, but each player can only have 3 pieces on the board. Place a fourth and your oldest one disappears.",
		icon: TicTacToeIcon,
		github: "https://github.com/tiago-ds/tic-tac-toe",
		live: "https://tiago-ds.github.io/tic-tac-toe/",
		name: "My custom tic-tac-toe",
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
