import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import AboutSection from "../sections/AboutSection";
import ContactSection from "../sections/ContactSection";
import Footer from "../sections/Footer";
import HeroSection from "../sections/HeroSection";
import ProjectsSection from "../sections/ProjectsSection";
import { SECTION_IDS, type SectionId } from "../sections/sections";
import { scrollToSection } from "../utils/scrollToSection";

// How long to keep a section in place while the page above it settles.
const SETTLE_MS = 5000;

const USER_SCROLL_EVENTS = ["wheel", "touchstart", "keydown", "pointerdown"];

/**
 * Jumping to a section right after the page renders is not enough: images,
 * web fonts and the "Now playing" card load afterwards and grow the sections
 * above, pushing the target down. Re-run `jump` whenever the page resizes,
 * for the first few seconds or until the person starts scrolling.
 */
function keepInView(jump: () => void) {
	const observer = new ResizeObserver(() => jump());
	const stop = () => {
		observer.disconnect();
		window.clearTimeout(timer);

		for (const type of USER_SCROLL_EVENTS) {
			window.removeEventListener(type, stop);
		}
	};
	const timer = window.setTimeout(stop, SETTLE_MS);

	observer.observe(document.body);

	for (const type of USER_SCROLL_EVENTS) {
		window.addEventListener(type, stop, { once: true, passive: true });
	}
}

// Set by the old routes (/about-me, /projects, /contact) and by the menu when
// it is used away from this page.
interface SinglePageState {
	section?: SectionId;
}

/**
 * The whole site on one page. Only composes the sections: each one lives in
 * its own file under src/sections so they can be changed independently.
 */
export default function SinglePage() {
	const location = useLocation();
	const navigate = useNavigate();
	const state = location.state as SinglePageState | null;
	const target =
		state?.section && SECTION_IDS.includes(state.section)
			? state.section
			: undefined;

	useEffect(() => {
		if (!target) {
			return;
		}

		const jump = () => scrollToSection(target, "auto");

		jump();
		keepInView(jump);

		// Drop the state so a reload or "back" does not jump again.
		navigate("/", { replace: true, state: null });
	}, [target, navigate]);

	return (
		<div className="w-full">
			<HeroSection />
			<AboutSection />
			<ProjectsSection />
			<ContactSection />
			<Footer />
		</div>
	);
}
