import { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
  useParams,
} from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import { decodeRoute } from "./utils/routeCrypto";

const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        const header = document.querySelector("#header") as HTMLElement | null;
        const offset = header?.offsetHeight || 0;
        window.scrollTo({
          top: (target as HTMLElement).offsetTop - offset,
          behavior: "smooth",
        });
        return;
      }
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

const EncryptedRouteResolver = () => {
  const { token } = useParams();
  const decoded = token ? decodeRoute(token) : null;

  if (decoded === "projects") {
    return <Projects />;
  }

  if (decoded?.startsWith("project:")) {
    return <ProjectDetails slug={decoded.slice("project:".length)} />;
  }

  return <Navigate to="/" replace />;
};

function App() {
  return (
    <Router>
      <ScrollManager />
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:token" element={<EncryptedRouteResolver />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
