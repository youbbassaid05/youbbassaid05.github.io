import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import projectsData from "../../json/Projects.json";
import "./header.css";

const Header = () => {
  return (
    <motion.section
      className="header-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <motion.img
        src="/project-cover.jpg"
        alt="Projects Portfolio"
        className="cover-image"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.1 }}
      />
      <div className="overlay">
        <motion.div
          className="project-title"
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          <span className="header-badge">Portfolio Archive</span>
          <h1>My Portfolio Projects</h1>
          <p>
            A curated collection of AI models, mobile apps, desktop tools, and
            web applications.
          </p>
          <div className="header-meta">
            <Link to="/" className="header-home-link">
              <ArrowLeft size={16} />
              <span>Back to Home</span>
            </Link>
            <span className="header-count">
              {projectsData.length} Completed Projects
            </span>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Header;
