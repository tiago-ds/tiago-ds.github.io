import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// The router keeps the scroll position between routes, so leaving the long
// single page (e.g. with the Konami code) opened /secret halfway down. Start
// each route at the top; the single page then scrolls to a section if asked.
// Must render before the routes so this effect runs first.
export default function ScrollToTop() {
	const { pathname } = useLocation();

	useEffect(() => {
		window.scrollTo(0, 0);
	}, [pathname]);

	return null;
}
