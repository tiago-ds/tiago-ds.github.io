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
			className="mx-auto w-full max-w-[var(--container-content)] px-6 pb-[clamp(56px,6vw,96px)] text-left"
		>
			<h2
				id="about-title"
				className="font-title text-title m-0 mb-7 text-[clamp(30px,3vw,42px)] font-bold uppercase"
			>
				A bit more about me
			</h2>

			<div className="about-grid">
				<NowPlaying />
				<MyInstruments />
				<MyMovies />
				<MyPets />
			</div>
		</section>
	);
}
