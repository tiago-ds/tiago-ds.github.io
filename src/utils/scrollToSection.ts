import type { SectionId } from "../sections/sections";

// Fired on window whenever something scrolls to a section, so the menu can mark
// the destination right away instead of flickering through the sections the
// smooth scroll passes on the way.
export const SECTION_NAVIGATE_EVENT = "sectionnavigate";

/**
 * Scrolls the single page to a section. Never use `href="#about"` for this:
 * with the HashRouter that is a route, not an anchor.
 *
 * The sticky menu's height is taken into account by `scroll-padding-top` on
 * <html> (see index.css). Returns false when the section is not on the page
 * (for example on /secret), so the caller can navigate home instead.
 */
export function scrollToSection(
	id: SectionId,
	behavior: ScrollBehavior = "smooth",
): boolean {
	const element = document.getElementById(id);

	if (!element) {
		return false;
	}

	const reduceMotion = window.matchMedia(
		"(prefers-reduced-motion: reduce)",
	).matches;

	window.dispatchEvent(
		new CustomEvent<SectionId>(SECTION_NAVIGATE_EVENT, { detail: id }),
	);

	element.scrollIntoView({
		behavior: reduceMotion ? "auto" : behavior,
		block: "start",
	});

	return true;
}
