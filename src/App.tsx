import "./App.css";
import { HashRouter } from "react-router-dom";
import AppRoutes from "./Routes";
import KonamiUnlock from "./components/KonamiUnlock";
import ScrollToTop from "./components/ScrollToTop";
import NavComponent from "./components/Nav/NavComponent";

function App() {
	return (
		<HashRouter>
			<KonamiUnlock />
			<ScrollToTop />

			<NavComponent />
			<main className="flex justify-center">
				<AppRoutes />
			</main>
		</HashRouter>
	);
}

export default App;
