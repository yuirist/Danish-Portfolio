import React, { useEffect, useRef, useState } from 'react';
import './PhoneTour.css';
import onFirstView from './onFirstView';
import prefersLessMotion from './prefersLessMotion';

// A phone that plays a silent recording of an app, next to a list of its steps.
// Each step is { at, title, text }, where at is its second in the video. glow is
// the colour of the light behind the phone. The video starts by itself when it
// comes into view and pauses when it leaves.
const PhoneTour = ({
  src, poster, glow, description, heading, steps,
}) => {
  const tour = useRef(null);
  const video = useRef(null);
  const stopWaiting = useRef(() => {});
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  // iPhones only have their own full-screen video player.
  const canFillScreen = document.fullscreenEnabled || 'webkitEnterFullscreen' in HTMLVideoElement.prototype;

  // A browser may refuse to start the video. The play button then stays visible.
  const play = () => video.current.play().catch(() => {});

  const playInView = () => {
    stopWaiting.current = onFirstView(video.current, 0.5, play);
  };

  useEffect(() => {
    const player = video.current;
    const showControls = () => {
      player.controls = document.fullscreenElement === player;
    };
    player.addEventListener('fullscreenchange', showControls);
    if (!prefersLessMotion()) playInView();
    return () => {
      player.removeEventListener('fullscreenchange', showControls);
      stopWaiting.current();
    };
  }, []);

  const follow = () => {
    const { currentTime, duration, paused } = video.current;
    const { top, bottom } = video.current.getBoundingClientRect();
    if (!paused && (bottom < 0 || top > window.innerHeight)) {
      video.current.pause();
      playInView();
    }

    const step = Math.max(0, steps.filter(({ at }) => at <= currentTime).length - 1);
    const { at } = steps[step];
    const end = steps[step + 1]?.at ?? duration;
    tour.current.style.setProperty('--played', (currentTime - at) / (end - at));
    setCurrent(step);
  };

  const toggle = () => {
    stopWaiting.current();
    if (playing) video.current.pause();
    else play();
  };

  const goTo = (step) => {
    stopWaiting.current();
    // Just past the start, so rounding never lands on the step before.
    video.current.currentTime = steps[step].at + 0.01;
    setCurrent(step);
    play();
  };

  const openFullScreen = async () => {
    const player = video.current;
    stopWaiting.current();
    play();
    try {
      if (player.requestFullscreen) await player.requestFullscreen();
      else player.webkitEnterFullscreen();
    } catch {
      // The video keeps playing in the page.
    }
  };

  const stateOf = (step) => {
    if (step === current) return 'is-current';
    return step < current ? 'is-done' : '';
  };

  return (
    <div className={playing ? 'tour is-playing' : 'tour'} ref={tour} style={{ '--glow': glow }}>
      <div className="tour-phone">
        <video
          ref={video}
          src={src}
          poster={poster}
          aria-label={description}
          muted
          loop
          playsInline
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={follow}
        />
        {/* Pointing at the screen also plays and pauses. The buttons below do the same for the keyboard. */}
        <button type="button" className="tour-screen" onClick={toggle} tabIndex={-1} aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d={playing ? 'M7 5h3.5v14H7zm6.5 0H17v14h-3.5z' : 'M8 5.2v13.6L19 12z'} />
          </svg>
        </button>
      </div>

      <div className="tour-guide">
        <p className="tour-heading">{heading}</p>
        <ol className="tour-steps">
          {steps.map(({ title, text }, step) => (
            <li key={title} className={stateOf(step)}>
              <button type="button" onClick={() => goTo(step)} aria-current={step === current ? 'step' : undefined}>
                <b>{title}</b>
                <span>{text}</span>
              </button>
            </li>
          ))}
        </ol>
        {/* All texts share one place, so it is always as tall as the longest and nothing moves. */}
        <div className="tour-now" aria-hidden="true">
          {steps.map(({ title, text }, step) => (
            <p key={title} className={step === current ? 'is-shown' : ''}>
              <b>{title}</b>
              {text}
            </p>
          ))}
        </div>
        <div className="tour-buttons">
          <button type="button" className="tour-button" onClick={toggle} aria-label={`${playing ? 'Pause' : 'Play'}: ${heading}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={playing ? 'M7 5h3.5v14H7zm6.5 0H17v14h-3.5z' : 'M8 5.2v13.6L19 12z'} />
            </svg>
            {playing ? 'Pause' : 'Play'}
          </button>
          {canFillScreen && (
            <button type="button" className="tour-button" onClick={openFullScreen} aria-label={`Full screen: ${heading}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 10V4h6v2H6v4zm10-6h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z" />
              </svg>
              Full screen
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PhoneTour;
