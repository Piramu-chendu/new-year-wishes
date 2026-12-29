"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LogoutButton } from "@/components/auth/LogoutButton";
import { useGreetingTracking } from "@/hooks/useGreetingTracking";

import { brandConfig } from "@/config/brand";
import { videoConfig } from "@/config/video";
import { VideoControls } from "./VideoControls";
import { VideoCompletion } from "./VideoCompletion";
import styles from "@/app/greeting/greeting.module.css";

type SafariVideo = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
  webkitExitFullscreen?: () => void;
  webkitDisplayingFullscreen?: boolean;
};

interface GreetingExperienceProps {
  clientName: string;
  videoSrc: string;
}

export function GreetingExperience({
  clientName,
  videoSrc,
}: GreetingExperienceProps) {
  const { trackStart, trackCompletion, resetTracking } = useGreetingTracking();
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [loading, setLoading] = useState(true);
  const [needsInteraction, setNeedsInteraction] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [error, setError] = useState(false);
  const [nativeControls, setNativeControls] = useState(false);

  const clearHideTimer = useCallback(() => {
    if (hideTimer.current !== null) {
      clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  }, []);

  const showControls = useCallback(() => {
    setControlsVisible(true);
    clearHideTimer();

    hideTimer.current = setTimeout(() => {
      const video = videoRef.current;

      if (video && !video.paused && !video.ended) {
        setControlsVisible(false);
      }
    }, videoConfig.controlsHideDelay);
  }, [clearHideTimer]);

  const attemptPlayback = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;

    setNeedsInteraction(false);

    try {
      await video.play();
    } catch {
      if (video.error) {
        setError(true);
        setLoading(false);
        return;
      }

      setNeedsInteraction(true);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;

    async function startPlayback() {
      if (!video) return;

      // First attempt playback with sound.
      video.muted = false;

      try {
        await video.play();
      } catch {
        if (cancelled) return;

        if (video.error) {
          setError(true);
          setLoading(false);
          return;
        }

        // Browser autoplay policy: retry muted.
        video.muted = true;

        try {
          await video.play();
        } catch {
          if (cancelled) return;

          setError(Boolean(video.error));
          setNeedsInteraction(!video.error);
          setLoading(false);
        }
      }
    }

    void startPlayback();

    const syncFullscreen = () => {
      setFullscreen(Boolean(document.fullscreenElement));
    };

    const enterNativeFullscreen = () => setFullscreen(true);
    const exitNativeFullscreen = () => setFullscreen(false);

    document.addEventListener("fullscreenchange", syncFullscreen);
    video.addEventListener("webkitbeginfullscreen", enterNativeFullscreen);
    video.addEventListener("webkitendfullscreen", exitNativeFullscreen);

    return () => {
      cancelled = true;
      clearHideTimer();

      document.removeEventListener("fullscreenchange", syncFullscreen);
      video.removeEventListener("webkitbeginfullscreen", enterNativeFullscreen);
      video.removeEventListener("webkitendfullscreen", exitNativeFullscreen);
    };
  }, [clearHideTimer]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    showControls();

    if (video.paused) {
      void attemptPlayback();
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.muted || video.volume === 0) {
      video.muted = false;

      if (video.volume === 0) {
        video.volume = 1;
      }
    } else {
      video.muted = true;
    }

    setMuted(video.muted);
    setVolume(video.volume);
    showControls();
  };

  const changeVolume = (value: number) => {
    const video = videoRef.current;
    if (!video) return;

    video.volume = Math.max(0, Math.min(1, value));
    video.muted = value === 0;

    setVolume(video.volume);
    setMuted(video.muted);
    showControls();
  };

  const seek = (time: number) => {
    const video = videoRef.current;

    if (!video || !Number.isFinite(video.duration)) return;

    video.currentTime = Math.max(0, Math.min(time, video.duration));
    setCurrentTime(video.currentTime);
    showControls();
  };

  const toggleFullscreen = async () => {
    const container = containerRef.current;
    const video = videoRef.current as SafariVideo | null;

    if (!container || !video) return;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (video.webkitDisplayingFullscreen) {
        video.webkitExitFullscreen?.();
      } else if (container.requestFullscreen) {
        await container.requestFullscreen();
      } else if (video.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      } else {
        setNativeControls(true);
      }
    } catch {
      try {
        if (video.webkitEnterFullscreen) {
          video.webkitEnterFullscreen();
        } else {
          setNativeControls(true);
        }
      } catch {
        setNativeControls(true);
      }
    }

    showControls();
  };

  const replay = () => {
    resetTracking();
    const video = videoRef.current;
    if (!video) return;

    setCompleted(false);
    setError(false);
    setNeedsInteraction(false);

    video.currentTime = 0;
    setCurrentTime(0);

    showControls();
    void attemptPlayback();
  };

  const retry = () => {
    const video = videoRef.current;
    if (!video) return;

    setError(false);
    setLoading(true);
    setCompleted(false);
    setNeedsInteraction(false);

    video.load();
    void attemptPlayback();
  };

  const handleEnded = () => {
    void trackCompletion();
    setPlaying(false);
    setCompleted(true);
    setControlsVisible(true);
    clearHideTimer();

    const video = videoRef.current as SafariVideo | null;

    if (video?.webkitDisplayingFullscreen) {
      video.webkitExitFullscreen?.();
    }
  };

  return (
    <main
      ref={containerRef}
      className={styles.experience}
      onPointerMove={showControls}
      onPointerDown={showControls}
      onFocusCapture={showControls}
    >
      <video
        ref={videoRef}
        className={styles.video}
        src={videoSrc}
        aria-label={videoConfig.title}
        playsInline
        preload="auto"
        controls={nativeControls && !completed}
        onClick={() => {
          if (!nativeControls && !completed && !error) {
            togglePlay();
          }
        }}
        onLoadedMetadata={(event) => {
          const video = event.currentTarget;

          setDuration(
            Number.isFinite(video.duration) ? video.duration : 0
          );

          setVolume(video.volume);
          setMuted(video.muted);
        }}
        onDurationChange={(event) => {
          const value = event.currentTarget.duration;
          setDuration(Number.isFinite(value) ? value : 0);
        }}
        onTimeUpdate={(event) => {
          const video = event.currentTarget;

          setCurrentTime(video.currentTime);

          if (Number.isFinite(video.duration) && video.duration > 0) {
            setDuration(video.duration);
          }
        }}
        onVolumeChange={(event) => {
          setMuted(event.currentTarget.muted);
          setVolume(event.currentTarget.volume);
        }}
        onPlay={() => {
          setPlaying(true);
          setNeedsInteraction(false);
          showControls();
        }}
        onPlaying={() => {
          void trackStart();
          setLoading(false);
          setPlaying(true);
        }}
        onPause={() => {
          setPlaying(false);
          setControlsVisible(true);
          clearHideTimer();
        }}
        onWaiting={() => setLoading(true)}
        onCanPlay={() => setLoading(false)}
        onEnded={handleEnded}
        onError={() => {
          setError(true);
          setLoading(false);
          setPlaying(false);
          setNeedsInteraction(false);
        }}
      >
        Your browser does not support HTML5 video playback.
      </video>

      {!completed && (
        <>
          <header
            className={`${styles.header} ${
              !controlsVisible && playing ? styles.hidden : ""
            }`}
          >
            <span className={styles.headerBrand}>
              {brandConfig.companyName}
            </span>

            <span className={styles.headerYear}>
              NEW YEAR {brandConfig.year}
            </span>

            <LogoutButton
              className={styles.exitLink}
              aria-label="Back to invitation"
            >
              Exit
            </LogoutButton>
          </header>

          {loading && !error && !needsInteraction && (
            <div className={styles.statusOverlay} role="status">
              <span className={styles.spinner} />
              <p>Preparing your surprise...</p>
            </div>
          )}

          {needsInteraction && !error && (
            <div className={styles.statusOverlay}>
              <p className={styles.eyebrow}>ESPECIALLY FOR YOU</p>

              <h1 className={styles.overlayHeading}>
                Your New Year Surprise
              </h1>

              <button
                type="button"
                className={styles.primaryButton}
                onClick={() => {
                  if (videoRef.current) {
                    videoRef.current.muted = false;
                  }

                  void attemptPlayback();
                }}
              >
                Play Video
              </button>
            </div>
          )}

          {error && (
            <div className={styles.statusOverlay} role="alert">
              <h1 className={styles.overlayHeading}>
                Unable to play the video.
              </h1>

              <p>Please try loading your surprise again.</p>

              <button
                type="button"
                className={styles.primaryButton}
                onClick={retry}
              >
                Try Again
              </button>

              <LogoutButton className={styles.secondaryButton}>
                Back to Invitation
              </LogoutButton>
            </div>
          )}

          {muted && playing && !error && (
            <button
              type="button"
              className={styles.soundPrompt}
              onClick={toggleMute}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <path d="M3 9v6h4l5 4V5L7 9H3z" />
                <path d="M16 8a6 6 0 0 1 0 8" />
                <path d="M19 5a10 10 0 0 1 0 14" />
              </svg>

              Tap to Enable Sound
            </button>
          )}

          {!error && !needsInteraction && !nativeControls && (
            <div
              className={`${styles.controlsWrapper} ${
                !controlsVisible && playing ? styles.hidden : ""
              }`}
            >
              <VideoControls
                playing={playing}
                muted={muted}
                volume={volume}
                currentTime={currentTime}
                duration={duration}
                fullscreen={fullscreen}
                onTogglePlay={togglePlay}
                onToggleMute={toggleMute}
                onVolumeChange={changeVolume}
                onSeek={seek}
                onToggleFullscreen={() => void toggleFullscreen()}
              />
            </div>
          )}
        </>
      )}

      {completed && <VideoCompletion onReplay={replay} clientName={clientName} />}
    </main>
  );
}





