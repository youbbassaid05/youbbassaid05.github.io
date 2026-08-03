import { Link } from "react-router-dom";

interface ProjectProps {
  image: string;
  title: string;
  description: string;
  slug: string;
}

const Project = ({ image, title, description, slug }: ProjectProps) => {
  return (
    <div className="project-card">
      <div className="project-info">
        <img src={image} alt={title} className="img-fluid" loading="lazy" />
        <h5>{title}</h5>
        <p>{description}</p>
      </div>
      <Link to={`/projects/${slug}`} className="project-btn btn btn-primary">
        View Details
      </Link>
    </div>
  );
};
export default Project;
