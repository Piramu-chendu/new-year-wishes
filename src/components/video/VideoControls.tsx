"use client";

import styles from "@/app/greeting/greeting.module.css";

interface VideoControlsProps {
  playing: boolean;
  muted: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  fullscreen: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onVolumeChange: (volume: number) => void;
  onSeek: (time: number) => void;
  onToggleFullscreen: () => void;
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);

  return `${minutes}:${String(remaining).padStart(2, "0")}`;
}

export function VideoControls({
  playing,
  muted,
  volume,
  currentTime,
  duration,
  fullscreen,
  onTogglePlay,
  onToggleMute,
  onVolumeChange,
  onSeek,
  onToggleFullscreen,
}: VideoControlsProps) {
  return (
    <div className={styles.controls}>
      <input
        className={styles.progress}
        type="range"
        min={0}
        max={duration || 0}
        step={0.1}
        value={Math.min(currentTime, duration || 0)}
        onChange={(event) => onSeek(Number(event.target.value))}
        aria-label="Video playback position"
        aria-valuetext={formatTime(currentTime)}
        disabled={!duration}
      />

      <div className={styles.controlRow}>
        <button
          type="button"
          className={styles.iconButton}
          onClick={onTogglePlay}
          aria-label={playing ? "Pause video" : "Play video"}
          title={playing ? "Pause" : "Play"}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {playing ? (
              <>
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </>
            ) : (
              <path d="M7 4v16l14-8z" />
            )}
          </svg>
        </button>

        <button
          type="button"
          className={styles.iconButton}
          onClick={onToggleMute}
          aria-label={muted || volume === 0 ? "Unmute video" : "Mute video"}
          title={muted || volume === 0 ? "Unmute" : "Mute"}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 9v6h4l5 4V5L7 9H3z" />
            {muted || volume === 0 ? (
              <path d="m16 9 6 6m0-6-6 6" />
            ) : (
              <>
                <path d="M16 8a6 6 0 0 1 0 8" />
                <path d="M19 5a10 10 0 0 1 0 14" />
              </>
            )}
          </svg>
        </button>

        <input
          type="range"
          className={styles.volume}
          min={0}
          max={1}
          step={0.05}
          value={muted ? 0 : volume}
          onChange={(event) => onVolumeChange(Number(event.target.value))}
          aria-label="Video volume"
        />

        <span className={styles.time}>
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>

        <div className={styles.spacer} />

        <button
          type="button"
          className={styles.iconButton}
          onClick={onToggleFullscreen}
          aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          title={fullscreen ? "Exit fullscreen" : "Fullscreen"}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {fullscreen ? (
              <path d="M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6" />
            ) : (
              <path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6" />
            )}
          </svg>
        </button>
      </div>
    </div>
  );
}
