import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Github,
} from "lucide-react";
import projectsData from "../json/Projects.json";
import {
  getProjectDetailsPath,
  getProjectsPath,
} from "../utils/routeCrypto";
import "./ProjectDetails.css";

interface ProjectDetailsProps {
  slug?: string;
}

const getTypeLabel = (type: string) => {
  if (type === "AI Model") {
    return "Model Capabilities";
  }

  return "Main Features";
};

const ProjectDetails = ({ slug: propSlug }: ProjectDetailsProps) => {
  const { slug: paramSlug } = useParams();
  const slug = propSlug ?? paramSlug;
  const projectsPath = getProjectsPath();
  const currentIndex = projectsData.findIndex((item) => item.slug === slug);
  const project = currentIndex >= 0 ? projectsData[currentIndex] : undefined;

  if (!project) {
    return (
      <main className="project-details-page">
        <div className="container project-not-found-wrap">
          <div className="project-not-found">
            <p className="project-type-badge">Project not found</p>
            <h1>We could not find this project.</h1>
            <Link to={projectsPath} className="btn btn-primary">
              Back to Projects
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const prevProject =
    currentIndex > 0 ? projectsData[currentIndex - 1] : null;

  const formattedStatus = project.status
    ? project.status.charAt(0).toUpperCase() + project.status.slice(1)
    : "Completed";

  return (
    <main className="project-details-page">
      <section className="project-details-hero">
        <img className="hero-bg" src="/project-cover.jpg" alt="" />
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to={projectsPath} className="project-back-link">
              <ArrowLeft size={16} />
              <span>Back to Projects</span>
            </Link>

            <div className="row align-items-center g-4">
              <div className="col-lg-6">
                <span className="project-type-badge">{project.type}</span>
                <h1>{project.title}</h1>
                <p className="project-description">{project.description}</p>

                <div className="project-actions">
                  {project.url && (
                    <a
                      href={project.url}
                      className="btn btn-primary"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ExternalLink size={16} />
                      <span>Live Preview</span>
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      className="btn btn-outline-light"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Github size={16} />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="col-lg-6">
                <div className="project-image-frame">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-details-image"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="project-details-content">
        <div className="container">
          <div className="row g-4">
            <motion.div
              className="col-lg-7"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="project-details-panel">
                <h2>Overview</h2>
                <p>{project.overview}</p>
              </div>

              <div className="project-details-panel">
                <h2>{getTypeLabel(project.type)}</h2>
                <ul className="project-feature-list">
                  {project.features.map((feature) => (
                    <li key={feature}>
                      <CheckCircle2 size={18} className="feature-icon" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div
              className="col-lg-5"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="project-details-panel">
                <h2>Project Info</h2>
                <dl className="project-info-list">
                  <div>
                    <dt>Type</dt>
                    <dd>{project.type}</dd>
                  </div>
                  <div>
                    <dt>Category</dt>
                    <dd>{project.category}</dd>
                  </div>
                  <div>
                    <dt>Status</dt>
                    <dd>
                      <span className="status-pill">{formattedStatus}</span>
                    </dd>
                  </div>
                  <div>
                    <dt>Stack</dt>
                    <dd>{project.technologies.length} Technologies</dd>
                  </div>
                </dl>
              </div>

              <div className="project-details-panel">
                <h2>Technologies</h2>
                <div className="project-tech-list">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {prevProject && (
            <div className="project-pager">
              <Link
                to={getProjectDetailsPath(prevProject.slug)}
                className="project-pager-card"
              >
                <span className="pager-label">
                  <ArrowLeft size={15} /> Previous Project
                </span>
                <strong>{prevProject.title}</strong>
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default ProjectDetails;
