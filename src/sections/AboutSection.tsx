import { MyInstruments } from "../components/MoreAboutMe/MyInstruments/MyInstruments";
import MyMovies from "../components/MoreAboutMe/MyMovies/MyMovies";
import { MyPets } from "../components/MoreAboutMe/MyPets/MyPets";
import NowPlaying from "../components/MoreAboutMe/NowPlaying/NowPlaying";
import "../components/MoreAboutMe/moreAboutMe.css";

export default function AboutSection() {
	return (
		<section
			id="about"
			aria-labelledby="about-title"
			className="mx-auto w-full max-w-[var(--container-content)] px-6 pb-12 md:pb-24"
		>
			<h2 id="about-title" className="sr-only">
				More about me
			</h2>

			<div className="css-grid-collage-container">
				<div className="grid-item now-playing-container">
					<NowPlaying />
				</div>

				<div className="grid-item my-instruments-container">
					<MyInstruments />
				</div>

				<div className="grid-item movies-container">
					<MyMovies />
				</div>

				<div className="grid-item pets-container">
					<MyPets />
				</div>
			</div>
		</section>
	);
}
