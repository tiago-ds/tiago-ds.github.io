import { useEffect, useState } from "react";

import type { SectionId } from "../sections/sections";
import { SECTION_NAVIGATE_EVENT } from "../utils/scrollToSection";

// How long to ignore the observer after a menu click if the browser never
// fires `scrollend` (no scroll needed, or no support).
const LOCK_FALLBACK_MS = 1200;

/**
 * Tracks which section is under the sticky menu. A section counts as active
 * while it overlaps the band between the bottom of the menu and the middle of
 * the viewport; when several do, the first one wins. At the very bottom of
 * the page the last section wins, since a short one may never reach the band.
 */
export default function useActiveSection(
	ids: readonly SectionId[],
	navHeight: number,
	enabled: boolean,
): SectionId | null {
	const [active, setActive] = useState<SectionId | null>(null);

	useEffect(() => {
		if (!enabled) {
			return;
		}

		const visible = new Set<SectionId>();
		let locked = false;
		let lockTimer: number | undefined;

		const pick = () => {
			if (locked) {
				return;
			}

			const { scrollHeight } = document.documentElement;

			if (
				window.scrollY > 0 &&
				window.innerHeight + window.scrollY >= scrollHeight - 2
			) {
				setActive(ids[ids.length - 1]);
				return;
			}

			const first = ids.find((id) => visible.has(id));

			if (first) {
				setActive(first);
			}
		};

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					const id = entry.target.id as SectionId;

					if (entry.isIntersecting) {
						visible.add(id);
					} else {
						visible.delete(id);
					}
				}

				pick();
			},
			// +2px so the section that ends exactly under the menu does not count.
			{ rootMargin: `-${Math.round(navHeight) + 2}px 0px -50% 0px` },
		);

		for (const id of ids) {
			const element = document.getElementById(id);

			if (element) {
				observer.observe(element);
			}
		}

		const unlock = () => {
			window.clearTimeout(lockTimer);

			if (locked) {
				locked = false;
				pick();
			}
		};

		const handleNavigate = (event: Event) => {
			setActive((event as CustomEvent<SectionId>).detail);
			locked = true;
			window.clearTimeout(lockTimer);
			lockTimer = window.setTimeout(unlock, LOCK_FALLBACK_MS);
		};

		// The observer only fires when a section crosses the band, so the
		// bottom-of-page case needs the scroll position too.
		const handleScroll = () => {
			if (!locked) {
				pick();
			}
		};

		window.addEventListener(SECTION_NAVIGATE_EVENT, handleNavigate);
		window.addEventListener("scrollend", unlock);
		window.addEventListener("scroll", handleScroll, { passive: true });

		return () => {
			observer.disconnect();
			window.clearTimeout(lockTimer);
			window.removeEventListener(SECTION_NAVIGATE_EVENT, handleNavigate);
			window.removeEventListener("scrollend", unlock);
			window.removeEventListener("scroll", handleScroll);
		};
	}, [ids, navHeight, enabled]);

	return enabled ? active : null;
}
