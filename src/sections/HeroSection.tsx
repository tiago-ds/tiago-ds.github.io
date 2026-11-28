import { useNavigate } from "react-router-dom";

import myPicture from "../assets/me.jpg";
import useTapSequence from "../hooks/useTapSequence";
import { SECRET_PATH, SECRET_TAPS } from "../secret";

export default function HeroSection() {
	const navigate = useNavigate();

	// The way in on a phone, where the Konami code cannot be typed.
	const handleTap = useTapSequence(SECRET_TAPS, () => navigate(SECRET_PATH));

	return (
		<section
			id="home"
			className="mx-auto w-full max-w-[var(--container-content)] px-6 pt-8 pb-12 md:pt-16 md:pb-24"
		>
			<div className="bg-card flex flex-col-reverse items-center gap-12 rounded-[2rem] p-5 md:p-12 lg:flex-row">
				<div className="m-1 flex flex-col">
					<h1 className="font-title text-title flex flex-col text-left text-base font-bold uppercase md:text-[2.5rem]">
						<span>Hello! I am Tiago,</span>
						<span>Fullstack Developer</span>
					</h1>

					<p className="font-body text-regular text-left text-base leading-[1.6] font-normal md:text-2xl md:leading-[1.6]">
						I have a passion for creating and developing web applications. I am
						currently engaged in a bachelor&apos;s for Computer Science and I
						like to learn new technologies. Also, I like purple a lot.
					</p>
				</div>
				<img
					className="w-[150px] rounded-full md:w-[270px] xl:w-[350px]"
					onClick={handleTap}
					alt="Tiago's Picture. He has a purple fringe, and is using a black jacket.
          He has a small smile, and the background of the picture has golden lights"
					src={myPicture}
				/>
			</div>
		</section>
	);
}
