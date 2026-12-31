import React, { useRef, useState } from 'react';
import PhoneTour from './PhoneTour';
import VideoPreviews from './VideoPreviews';
import './ProjectCard.css';

const ProjectCard = ({
  image, imageAlt, imageColor, walkthrough, tour, videos, kind, name, summary, points, stack, links,
}) => {
  const player = useRef(null);
  const [started, setStarted] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [failed, setFailed] = useState(false);

  const play = () => {
    const video = player.current;
    setStarted(true);
    video.focus({ preventScroll: true });
    video.play().catch(() => {
      setExpanded(false);
      setStarted(false);
    });
  };

  const openFullscreen = async () => {
    // The button sits below the player on narrow screens. Return to the video on exit.
    const { top, bottom } = player.current.getBoundingClientRect();
    if (top < 0 || bottom > window.innerHeight) {
      player.current.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
    play();
    // Some embedded browsers never resolve the native full-screen request.
    setExpanded(true);
    if (!player.current.requestFullscreen) return;
    try {
      await player.current.requestFullscreen();
      setExpanded(false);
    } catch {
      // Keep the same player open at the size of the browser window.
    }
  };

  return (
    <article className={tour ? 'project is-app' : 'project'}>
      {walkthrough ? (
        <div
          className={expanded ? 'project-video is-expanded' : 'project-video'}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setExpanded(false);
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
          }}
        >
          <video
            ref={player}
            src={walkthrough.src}
            poster={walkthrough.poster}
            aria-label={walkthrough.description}
            controls={started}
            tabIndex={started ? 0 : -1}
            muted
            playsInline
            preload="none"
            onError={() => {
              setExpanded(false);
              setFailed(true);
            }}
          />
          {expanded && (
            <button
              className="project-close"
              type="button"
              aria-label="Exit full screen"
              onClick={() => {
                setExpanded(false);
                player.current.focus();
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 5l14 14M19 5 5 19" />
              </svg>
            </button>
          )}
          {failed ? (
            <a className="project-play" href={walkthrough.src} download>
              <span>Download walkthrough</span>
            </a>
          ) : !started && (
            <button type="button" className="project-play" onClick={play}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 4.5a1 1 0 0 1 1.5-.86l13 7.5a1 1 0 0 1 0 1.72l-13 7.5a1 1 0 0 1-1.5-.86Z" />
              </svg>
              <span><b>Play walkthrough</b> {walkthrough.duration}</span>
            </button>
          )}
        </div>
      ) : tour ? (
        <PhoneTour {...tour} name={name} />
      ) : videos ? (
        <VideoPreviews videos={videos} />
      ) : (
        <div className="project-image" style={{ backgroundColor: imageColor }}>
          <img src={image} alt={imageAlt} loading="lazy" />
        </div>
      )}
      <div className="project-text">
        <p className="project-kind">{kind}</p>
        <h3>{name}</h3>
        <p>{summary}</p>
        {points && (
          <ul className="project-points">
            {points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        )}
        <ul className="project-stack" aria-label="Skills used">
          {stack.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
        {(links || walkthrough) && (
          <div className="project-links">
            {walkthrough && !failed && (
              <button className="button project-fullscreen" type="button" onClick={openFullscreen}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M1 6V1h5m6 0h5v5m0 6v5h-5m-6 0H1v-5" />
                </svg>
                Full screen
              </button>
            )}
            {links?.map(({ label, url }) => (
              <a key={url} className="button" href={url} target="_blank" rel="noreferrer">{label}</a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
