import { motion } from "framer-motion";
import "./header.css";

const Header = () => {
  return (
    <motion.section
      className="header-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.img
        src="/project-cover.jpg"
        alt="Projects Portfolio"
        className="cover-image"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2 }}
      />
      <div className="overlay">
        <motion.div
          className="project-title"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <h1>My Portfolio Projects</h1>
          <p>A showcase of my best work and creative solutions</p>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Header;
