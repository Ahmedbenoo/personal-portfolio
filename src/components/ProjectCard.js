import { BoxArrowUpRight } from "react-bootstrap-icons";

export const ProjectCard = ({ title, description, imgUrl, url }) => {
  return (
    <a className="project-card" href={url} target="_blank" rel="noreferrer">
      <div className="project-card-media">
        <img src={imgUrl} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="project-card-body">
        <h3>{title}</h3>
        {description ? <p>{description}</p> : null}
        <span className="project-card-cta">
          View project
          <BoxArrowUpRight size={13} aria-hidden="true" />
        </span>
      </div>
    </a>
  );
};
