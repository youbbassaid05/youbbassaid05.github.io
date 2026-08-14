import Header from "../components/Projects/header";
import { motion } from "framer-motion";
import projectsData from "../json/Projects.json";
import { useState } from "react";
import Project from "../components/Home/Project";
import "../components/Projects/filter-buttons.css";
import "./Projects.css";

const Projects = () => {
  const [filter, setFilter] = useState("all");

  // Filter projects based on selected category
  const filteredProjects =
    filter === "all"
      ? projectsData
      : projectsData.filter((project) => project.category === filter);

  return (
    <>
      <Header />

      <div className="container">
        <div className="filter-buttons my-4">
          <button
            className={`btn ${
              filter === "all" ? "btn-primary" : "btn-outline-primary"
            } me-2`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={`btn ${
              filter === "Website" ? "btn-primary" : "btn-outline-primary"
            } me-2`}
            onClick={() => setFilter("Website")}
          >
            Websites
          </button>
          <button
            className={`btn ${
              filter === "App" ? "btn-primary" : "btn-outline-primary"
            } me-2`}
            onClick={() => setFilter("App")}
          >
            Apps
          </button>
<button
            className={`btn ${
              filter === "AI Model" ? "btn-primary" : "btn-outline-primary"
            } me-2`}
            onClick={() => setFilter("AI Model")}
          >
            AI Models
          </button>
          <button
            className={`btn ${
              filter === "Desktop App" ? "btn-primary" : "btn-outline-primary"
            } me-2`}
            onClick={() => setFilter("Desktop App")}
          >
            Desktop Apps
          </button>
        </div>
      </div>

      <section className="projects-page">
        <div className="container">
          <motion.h2
            className="section-title mt-3"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            My Projects
          </motion.h2>

          <div className="row">
            {filteredProjects.map((project, index) => (
              <motion.div
                className="col-sm-4 col-md-4 mb-4"
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Project
                  title={project.title}
                  image={project.image}
                  description={project.description}
                  slug={project.slug}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Projects;
