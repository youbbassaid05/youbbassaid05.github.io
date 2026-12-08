import { motion } from "framer-motion";
import Project from "./Project";
import projectsData from "../../json/Projects.json";
import { Link } from "react-router-dom";
import { getProjectsPath } from "../../utils/routeCrypto";

const Projects = () => {
  const latestProjects = projectsData.slice(-6);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >
          Projects
        </motion.h2>

        <div className="row">
          {latestProjects.map((project, index) => (
            <motion.div
              className="col-12 col-md-6 col-lg-4 mb-4"
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: index * 0.2 }}
            >
              <Project
                image={project.image}
                title={project.title}
                description={project.description}
                slug={project.slug}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <Link to={getProjectsPath()} className="btn btn-primary">
            View More Projects
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
