import AboutCard from "../AboutCard";
import { type Movie, movies } from "../../../data/movies";

interface IMovieContentProps {
	movie: Movie;
}

const MovieContent: React.FC<IMovieContentProps> = ({ movie }) => {
	return (
		<li className="min-w-0">
			{/* The synopsis stays off the screen, as the link's tooltip. */}
			<a
				className="text-title hover:text-regular flex items-center gap-3.5 no-underline"
				href={movie.url}
				target="_blank"
				rel="noopener noreferrer"
				title={movie.description}
			>
				{/* The title is in the link text, so the poster is decorative. */}
				<img
					className="h-[132px] w-[88px] flex-none rounded-xl object-cover"
					src={movie.cover}
					alt=""
					width={176}
					height={264}
					loading="lazy"
					decoding="async"
				/>
				<span className="flex min-w-0 flex-col gap-1">
					<span className="font-title text-[18px] leading-[1.2] font-semibold uppercase">
						{movie.name}
					</span>
					<span className="font-body text-regular text-[15px]">
						{movie.year}
					</span>
					<span className="font-body text-[15px] font-bold">
						IMDb <span aria-hidden="true">↗</span>
					</span>
				</span>
			</a>
		</li>
	);
};

export default function MyMovies() {
	return (
		<AboutCard title="Favorite movies">
			<ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4 p-0">
				{movies.map((movie) => (
					<MovieContent key={movie.name} movie={movie} />
				))}
			</ul>
		</AboutCard>
	);
}
