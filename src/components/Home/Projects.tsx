import { motion } from "framer-motion";
import Project from "./Project";
import projectsData from "../../json/Projects.json";
import { Link } from "react-router-dom";

const Projects = () => {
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
          {projectsData.map((project, index) => (
            <motion.div
              className="col-sm-4"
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
          <Link to="/projects" className="btn btn-primary">
            View More Projects
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
