// The sections of the single page, in the order they appear. The menu, the
// active-section tracking and the old-route redirects all read this list.
export const SECTIONS = [
	{ id: "home", label: "Home" },
	{ id: "about", label: "About" },
	{ id: "projects", label: "Projects" },
	{ id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

export const SECTION_IDS: readonly SectionId[] = SECTIONS.map(({ id }) => id);
