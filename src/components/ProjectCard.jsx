import React from 'react';
import './ProjectCard.css';

const ProjectCard = ({
  image, imageAlt, imageColor, name, summary, points, stack, links,
}) => (
  <article className="project">
    <div className="project-image" style={{ backgroundColor: imageColor }}>
      <img src={image} alt={imageAlt} loading="lazy" />
    </div>
    <div className="project-text">
      <h3>{name}</h3>
      <p>{summary}</p>
      <ul className="project-points">
        {points.map((point) => <li key={point}>{point}</li>)}
      </ul>
      <ul className="project-stack" aria-label="Skills used">
        {stack.map((skill) => <li key={skill}>{skill}</li>)}
      </ul>
      {links && (
        <div className="project-links">
          {links.map(({ label, url }) => (
            <a key={url} className="button" href={url} target="_blank" rel="noreferrer">{label}</a>
          ))}
        </div>
      )}
    </div>
  </article>
);

export default ProjectCard;
