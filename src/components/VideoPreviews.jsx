import React, { useEffect, useRef, useState } from 'react';
import prefersLessMotion from './prefersLessMotion';
import './VideoPreviews.css';

const playerUrl = (id, options) => (
  `https://www.youtube-nocookie.com/embed/${id}?${new URLSearchParams({ autoplay: 1, playsinline: 1, rel: 0, ...options })}`
);

// Plays without sound over the cover. It stays hidden until the video really
// plays, so a slow connection shows the cover and not a black box.
const HoverPreview = ({ id }) => {
  const frame = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    // Kept here because a last message can arrive after the frame is removed.
    const player = frame.current;
    const listen = ({ source, data }) => {
      if (source !== player.contentWindow || typeof data !== 'string') return;
      if (/"playerState":1\b/.test(data)) setPlaying(true);
    };
    window.addEventListener('message', listen);
    return () => window.removeEventListener('message', listen);
  }, []);

  return (
    <iframe
      ref={frame}
      className={playing ? 'video-hover is-playing' : 'video-hover'}
      src={playerUrl(id, { mute: 1, controls: 0, disablekb: 1, enablejsapi: 1, start: 10 })}
      title="Preview without sound"
      allow="autoplay"
      tabIndex={-1}
      aria-hidden="true"
      // YouTube only reports its state after it gets this message.
      onLoad={() => frame.current.contentWindow.postMessage('{"event":"listening"}', '*')}
    />
  );
};

const VideoPreviews = ({ videos }) => {
  const dialog = useRef(null);
  const hoverTimer = useRef(null);
  const [hovered, setHovered] = useState(null);
  const [watching, setWatching] = useState(null);
  const video = videos[watching];

  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  const stopPreview = () => {
    clearTimeout(hoverTimer.current);
    setHovered(null);
  };

  const startPreview = (event, id) => {
    if (event.pointerType !== 'mouse' || prefersLessMotion()) return;
    // The short wait keeps a pointer that only passes by from loading a video.
    hoverTimer.current = setTimeout(() => setHovered(id), 250);
  };

  const watch = (index) => {
    stopPreview();
    setWatching(index);
    dialog.current.showModal();
  };

  // Removes the player at once. The dialog's own close event can come a second
  // later, and the sound would go on until then.
  const close = () => {
    setWatching(null);
    dialog.current.close();
  };

  const step = (by) => setWatching((watching + by + videos.length) % videos.length);

  return (
    <div className="videos">
      <ul className="video-list" aria-label="Videos">
        {videos.map(({ id, title, time, cover }, index) => (
          <li key={id} onPointerEnter={(event) => startPreview(event, id)} onPointerLeave={stopPreview}>
            <button type="button" aria-label={`Watch ${title}, ${time}`} onClick={() => watch(index)}>
              <span className="video-cover">
                <img src={cover} alt="" width="800" height="450" loading="lazy" />
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 4.5a1 1 0 0 1 1.5-.86l13 7.5a1 1 0 0 1 0 1.72l-13 7.5a1 1 0 0 1-1.5-.86Z" />
                </svg>
              </span>
              <span className="video-name">
                {title}
                <small>{time}</small>
              </span>
            </button>
            {hovered === id && <HoverPreview id={id} />}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="video-dialog"
        aria-labelledby="video-title"
        onClose={() => setWatching(null)}
        onClick={(event) => {
          // Only a click on the dark area around the player has the dialog itself as its target.
          if (event.target === dialog.current) close();
        }}
      >
        {video && (
          <div className="video-panel">
            <div className="video-bar">
              <h4 id="video-title">{video.title}</h4>
              <button type="button" aria-label="Close video" onClick={close}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" /></svg>
              </button>
            </div>
            {/* The key makes a new player for each video, so the browser's Back button isn't filled with videos. */}
            <iframe
              key={video.id}
              src={playerUrl(video.id)}
              title={video.title}
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
            />
            <div className="video-bar">
              <button type="button" aria-label="Previous video" onClick={() => step(-1)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
              </button>
              <span aria-live="polite">{watching + 1} of {videos.length}</span>
              <button type="button" aria-label="Next video" onClick={() => step(1)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
};

export default VideoPreviews;
