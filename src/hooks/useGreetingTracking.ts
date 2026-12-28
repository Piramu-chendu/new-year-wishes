"use client";

import { useCallback, useRef } from "react";

type PlaybackTracking = {
  startRequest: Promise<string | null> | null;
  completionRequested: boolean;
};

function createPlayback(): PlaybackTracking {
  return {
    startRequest: null,
    completionRequested: false,
  };
}

export function useGreetingTracking() {
  const playbackRef = useRef<PlaybackTracking>(
    createPlayback()
  );

  const trackStart = useCallback(() => {
    const playback = playbackRef.current;

    if (playback.startRequest) {
      return playback.startRequest;
    }

    playback.startRequest = (async () => {
      try {
        const response = await fetch(
          "/api/greeting/start",
          {
            method: "POST",
            credentials: "same-origin",
            cache: "no-store",
          }
        );

        if (!response.ok) {
          return null;
        }

        const result = await response.json();

        return result.success &&
          typeof result.viewId === "string"
          ? result.viewId
          : null;
      } catch {
        return null;
      }
    })();

    return playback.startRequest;
  }, []);

  const trackCompletion = useCallback(async () => {
    const playback = playbackRef.current;

    if (
      playback.completionRequested ||
      !playback.startRequest
    ) {
      return;
    }

    playback.completionRequested = true;

    try {
      const viewId = await playback.startRequest;

      if (!viewId) {
        return;
      }

      await fetch("/api/greeting/complete", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        keepalive: true,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ viewId }),
      });
    } catch {
      // Tracking failures must not interrupt playback.
    }
  }, []);

  const resetTracking = useCallback(() => {
    playbackRef.current = createPlayback();
  }, []);

  return {
    trackStart,
    trackCompletion,
    resetTracking,
  };
}
