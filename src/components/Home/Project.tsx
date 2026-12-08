import { Link } from "react-router-dom";
import { getProjectDetailsPath } from "../../utils/routeCrypto";

interface ProjectProps {
  image: string;
  title: string;
  description: string;
  slug: string;
  category?: string;
  technologies?: string[];
}

const Project = ({
  image,
  title,
  description,
  slug,
  category,
  technologies,
}: ProjectProps) => {
  return (
    <div className="project-card">
      <div className="project-info">
        <div className="project-thumb-wrap">
          <img src={image} alt={title} className="img-fluid" loading="lazy" />
          {category && <span className="project-card-badge">{category}</span>}
        </div>
        <h5>{title}</h5>
        <p>{description}</p>
        {technologies && technologies.length > 0 && (
          <div className="project-card-tags">
            {technologies.slice(0, 3).map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
            {technologies.length > 3 && (
              <span className="project-card-tag-more">
                +{technologies.length - 3}
              </span>
            )}
          </div>
        )}
      </div>
      <Link
        to={getProjectDetailsPath(slug)}
        className="project-btn btn btn-primary"
      >
        View Details
      </Link>
    </div>
  );
};
export default Project;
