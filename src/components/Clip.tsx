"use client";

import { useEffect, useRef, useState } from "react";
import s from "./BuiltList.module.css";

type Props = { src: string; poster: string; width: number; height: number; alt: string; active: boolean };

/** A real screen recording. It loads and plays once when its project opens. */
export default function Clip({ src, poster, width, height, alt, active }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (!active) {
      el.pause();
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.currentTime = 0;
    // The browser may refuse to autoplay. The button below still works.
    el.play().catch(() => {});
  }, [active]);

  function toggle() {
    const el = video.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  }

  return (
    <div className={s.media}>
      <video
        ref={video}
        src={src}
        // Browsers fetch a poster even when the video is hidden, so wait until it is needed.
        poster={active ? poster : undefined}
        width={width}
        height={height}
        aria-label={alt}
        muted
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" className={s.play} onClick={toggle}>
        {playing ? "Pause" : "Play"}<span className={s.hiddenText}> the recording</span>
      </button>
    </div>
  );
}
