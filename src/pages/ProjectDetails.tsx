import { Link, useParams } from "react-router-dom";
import projectsData from "../json/Projects.json";
import "./ProjectDetails.css";

const getTypeLabel = (type: string) => {
  if (type === "AI Model") {
    return "Model Capabilities";
  }

  return "Main Features";
};

const ProjectDetails = () => {
  const { slug } = useParams();
  const project = projectsData.find((item) => item.slug === slug);

  if (!project) {
    return (
      <main className="project-details-page">
        <div className="container project-not-found">
          <p className="project-type">Project not found</p>
          <h1>We could not find this project.</h1>
          <Link to="/projects" className="btn btn-primary">
            Back to Projects
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="project-details-page">
      <section className="project-details-hero hero-container">
        <img className="hero-bg" src="/project-cover.jpg" alt="" />
        <div className="container">
          <div className="project-details-shell">
            <Link to="/projects" className="project-back-link">
              Back to Projects
            </Link>

            <div className="row align-items-center g-4">
              <div className="col-lg-6">
                <span className="project-type">{project.type}</span>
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
                      Live Preview
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      className="btn btn-outline-primary"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Source Code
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
          </div>
        </div>
      </section>

      <section className="project-details-content">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-7">
              <div className="project-details-panel">
                <h2>Overview</h2>
                <p>{project.overview}</p>
              </div>

              <div className="project-details-panel">
                <h2>{getTypeLabel(project.type)}</h2>
                <ul className="project-feature-list">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col-lg-5">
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
                    <dd>{project.status ? project.status.charAt(0).toUpperCase() + project.status.slice(1) : "Completed"}</dd>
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
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProjectDetails;
