import { Navigate, Route, Routes } from "react-router-dom";
import { SECRET_PATH } from "./secret";
import HiddenProjects from "./components/HiddenProjects/HiddenProjects";
import SinglePage from "./pages/SinglePage";
import type { SectionId } from "./sections/sections";

// The pages that became sections. Old links still work: they open the single
// page, which scrolls to the section.
const OLD_ROUTES: { path: string; section: SectionId }[] = [
	{ path: "/about-me", section: "about" },
	{ path: "/projects", section: "projects" },
	{ path: "/contact", section: "contact" },
];

const AppRoutes: React.FC = () => {
	return (
		<Routes>
			<Route path="/" element={<SinglePage />} />

			{OLD_ROUTES.map(({ path, section }) => (
				<Route
					key={path}
					path={path}
					element={<Navigate to="/" replace state={{ section }} />}
				/>
			))}

			{/* Not in the nav: reached with the Konami code. */}
			<Route path={SECRET_PATH} element={<HiddenProjects />} />
			{/* Catch-all route for 404 Not Found */}
			{/* <Route path="*" element={<NotFound />} /> */}
		</Routes>
	);
};

export default AppRoutes;
