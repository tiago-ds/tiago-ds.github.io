import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import avatar from "../../assets/project-icons/github-io-icon.webp";
import useActiveSection from "../../hooks/useActiveSection";
import { SECTIONS, SECTION_IDS, type SectionId } from "../../sections/sections";
import { scrollToSection } from "../../utils/scrollToSection";

// Matches the default of --nav-height in index.css (12 + 44 + 12).
const DEFAULT_NAV_HEIGHT = 68;

export default function NavComponent() {
	const navRef = useRef<HTMLElement>(null);
	const [navHeight, setNavHeight] = useState(DEFAULT_NAV_HEIGHT);
	const navigate = useNavigate();
	const { pathname } = useLocation();
	const onSinglePage = pathname === "/";

	const active = useActiveSection(SECTION_IDS, navHeight, onSinglePage);

	// The bar is one row on wide screens and two on phones. Publish its real
	// height so scroll-padding-top and the active-section band follow it.
	useEffect(() => {
		const nav = navRef.current;

		if (!nav) {
			return;
		}

		const observer = new ResizeObserver(() => {
			const height = nav.getBoundingClientRect().height;

			document.documentElement.style.setProperty("--nav-height", `${height}px`);
			setNavHeight(height);
		});

		observer.observe(nav);

		return () => observer.disconnect();
	}, []);

	const goTo = (id: SectionId) => {
		// Off the single page (e.g. /secret) the section is not there: go home
		// and let the page scroll once it has rendered.
		if (!scrollToSection(id)) {
			navigate("/", { state: { section: id } });
		}
	};

	return (
		// The header, not the nav, is sticky: a sticky element only sticks
		// within its parent.
		<header
			ref={navRef}
			className="bg-nav sticky top-0 z-10 shadow-[0_4px_4px_rgba(0,0,0,0.12)]"
		>
			<nav
				aria-label="Main"
				className="mx-auto flex max-w-[var(--container-content)] flex-col items-start gap-[10px] px-6 py-3 sm:flex-row sm:items-center sm:justify-between"
			>
				<button
					type="button"
					onClick={() => goTo("home")}
					className="text-title flex cursor-pointer items-center gap-[10px] rounded-full pr-2"
				>
					<img src={avatar} alt="" className="bg-card size-11 rounded-full" />
					<span className="font-title text-2xl leading-none font-bold uppercase">
						Tiago
					</span>
				</button>

				<ul className="font-title m-0 flex list-none flex-nowrap gap-[2px] p-0 text-[clamp(14px,1.2vw,15px)] font-semibold uppercase">
					{SECTIONS.map(({ id, label }) => {
						const isActive = active === id;

						return (
							<li key={id}>
								<button
									type="button"
									onClick={() => goTo(id)}
									aria-current={isActive ? "true" : undefined}
									className={`text-title flex min-h-11 cursor-pointer items-center rounded-full px-[clamp(8px,1vw,14px)] whitespace-nowrap uppercase ${
										isActive ? "bg-sun font-bold" : "hover:bg-card/40"
									}`}
								>
									{label}
								</button>
							</li>
						);
					})}
				</ul>
			</nav>
		</header>
	);
}
