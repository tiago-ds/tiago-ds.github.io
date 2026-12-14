import { useNavigate } from "react-router-dom";

import myPicture from "../assets/me.jpg";
import myPicture400 from "../assets/me-400.webp";
import myPicture700 from "../assets/me-700.webp";
import avatar from "../assets/project-icons/github-io-icon.webp";
import useTapSequence from "../hooks/useTapSequence";
import { SECRET_PATH, SECRET_TAPS } from "../secret";
import { scrollToSection } from "../utils/scrollToSection";

// The photo is the LCP element. index.html preloads it with the same srcset and
// sizes, so the browser picks the same file for both and fetches it once.
const PHOTO_SRCSET = `${myPicture400} 400w, ${myPicture700} 700w`;
const PHOTO_SIZES = "(max-width: 468px) calc(100vw - 68px), 400px";

// Reem Kufi Fun draws red dots on lowercase letters, so every piece of text in
// it is uppercase. The buttons use onClick instead of href="#...", which the
// HashRouter would treat as a route.
const button =
	"font-title inline-flex h-[52px] cursor-pointer items-center rounded-full px-[26px] text-[17px] font-semibold uppercase transition-colors";

export default function HeroSection() {
	const navigate = useNavigate();

	// The way in on a phone, where the Konami code cannot be typed.
	const handleTap = useTapSequence(SECRET_TAPS, () => navigate(SECRET_PATH));

	return (
		<section
			id="home"
			className="mx-auto flex w-full max-w-[var(--container-content)] flex-wrap-reverse items-center gap-[clamp(32px,5vw,64px)] px-6 pt-[clamp(40px,6vw,88px)] pb-[clamp(48px,6vw,96px)]"
		>
			<div className="text-title min-w-0 flex-[1_1_460px]">
				<span className="bg-sun font-title inline-block rounded-full px-3.5 py-1.5 text-sm font-bold tracking-[0.06em] uppercase">
					Fullstack Developer
				</span>

				<h1 className="font-title mt-[18px] mb-0 text-[clamp(40px,5.2vw,72px)] leading-[1.08] font-bold uppercase">
					Hello!
					<br />I am Tiago.
				</h1>

				<p className="font-body mt-5 mb-0 max-w-[560px] text-[clamp(18px,1.6vw,22px)] leading-[1.6]">
					I have a passion for creating and developing web applications.
					I&rsquo;m doing a bachelor&rsquo;s in Computer Science and I like to
					learn new technologies.
				</p>

				<span className="bg-title font-title mt-4 inline-block -rotate-3 rounded-full px-4 py-2 text-base font-semibold text-white uppercase">
					Also, I like purple a lot.
				</span>

				<div className="mt-8 flex flex-wrap gap-3">
					<button
						type="button"
						onClick={() => scrollToSection("projects")}
						className={`${button} bg-title hover:bg-regular text-white`}
					>
						See my projects
					</button>
					<button
						type="button"
						onClick={() => scrollToSection("contact")}
						className={`${button} bg-sun text-title hover:bg-[#f9dc85]`}
					>
						Say hi
					</button>
				</div>
			</div>

			<div className="flex min-w-[260px] flex-[0_1_420px] justify-center">
				<div className="relative aspect-square w-[min(420px,100%)]">
					<img
						className="border-card absolute inset-0 size-full rounded-full border-[10px] object-cover"
						onClick={handleTap}
						alt="Photo of Tiago. He has a purple fringe and is wearing a black jacket, in front of golden lights."
						src={myPicture}
						srcSet={PHOTO_SRCSET}
						sizes={PHOTO_SIZES}
						width={700}
						height={700}
						fetchPriority="high"
						decoding="async"
					/>
					{/* The border is the page background at this height, so the
					    avatar looks cut out of the photo. */}
					<div className="bg-card absolute -right-[2%] -bottom-[2%] flex aspect-square w-2/5 items-center justify-center rounded-full border-8 border-[#c3a4d5]">
						<img
							className="h-auto w-[74%]"
							alt="Illustrated avatar of Tiago with purple curly hair"
							src={avatar}
						/>
					</div>
				</div>
			</div>
		</section>
	);
}
