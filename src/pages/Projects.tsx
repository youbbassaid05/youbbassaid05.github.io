import Header from "../components/Projects/header";
import { motion } from "framer-motion";
import projectsData from "../json/Projects.json";
import { useState } from "react";
import Project from "../components/Home/Project";
import "../components/Projects/filter-buttons.css";
import "./Projects.css";

const CATEGORIES = [
  { label: "All", value: "all" },
  { label: "AI Models", value: "AI Model" },
  { label: "Apps", value: "App" },
  { label: "Websites", value: "Website" },
  { label: "Desktop Apps", value: "Desktop App" },
];

const Projects = () => {
  const [filter, setFilter] = useState("all");

  const getCategoryCount = (value: string) =>
    value === "all"
      ? projectsData.length
      : projectsData.filter((project) => project.category === value).length;

  const filteredProjects =
    filter === "all"
      ? projectsData
      : projectsData.filter((project) => project.category === filter);

  return (
    <>
      <Header />

      <section className="projects-page">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Explore All Work
          </motion.h2>

          <div className="filter-buttons-wrap">
            <div className="filter-buttons">
              {CATEGORIES.map((category) => (
                <button
                  key={category.value}
                  type="button"
                  className={`btn ${
                    filter === category.value
                      ? "btn-primary"
                      : "btn-outline-primary"
                  }`}
                  onClick={() => setFilter(category.value)}
                >
                  <span>{category.label}</span>
                  <span className="filter-count">
                    {getCategoryCount(category.value)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="row">
            {filteredProjects.map((project, index) => (
              <motion.div
                className="col-12 col-md-6 col-lg-4 mb-4"
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <Project
                  title={project.title}
                  image={project.image}
                  description={project.description}
                  slug={project.slug}
                  category={project.category}
                  technologies={project.technologies}
                />
              </motion.div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <p className="text-center text-muted py-5">
              No projects found in this category.
            </p>
          )}
        </div>
      </section>
    </>
  );
};

export default Projects;
