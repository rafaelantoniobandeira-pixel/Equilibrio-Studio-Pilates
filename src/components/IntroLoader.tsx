/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState, useCallback } from 'react';

interface IntroLoaderProps {
  onComplete: () => void;
}

export default function IntroLoader({ onComplete }: IntroLoaderProps) {
  const [shouldRender, setShouldRender] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const hasExitedRef = useRef(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const exitTimerRef = useRef<number | null>(null);

  // Trigger the exit transition (guarded against double invocation)
  const handleExit = useCallback(() => {
    if (hasExitedRef.current) return;
    hasExitedRef.current = true;
    setIsExiting(true);

    exitTimerRef.current = window.setTimeout(() => {
      setShouldRender(false);
      onComplete();
    }, 800);
  }, [onComplete]);

  useEffect(() => {
    // Set video playback rate to accelerate the intro (2.35x speed)
    if (videoRef.current) {
      videoRef.current.playbackRate = 2.35;
    }

    // 1. Smoothly fade in the video on next frame
    const fadeRaf = requestAnimationFrame(() => {
      setIsVisible(true);
    });

    // 2. Playback fail-safe timer (3.5 seconds max since the video is highly accelerated)
    const safetyTimeout = window.setTimeout(() => {
      handleExit();
    }, 3500);

    return () => {
      cancelAnimationFrame(fadeRaf);
      window.clearTimeout(safetyTimeout);
      if (exitTimerRef.current) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, [handleExit]);

  if (!shouldRender) return null;

  return (
    <div
      className={`fixed inset-0 w-full h-full z-[9999] bg-[#000000] flex items-center justify-center select-none overflow-hidden transition-[opacity,transform] duration-[800ms] ease-in-out ${
        isExiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Compact Seamless Video Container matching pure black background */}
      <div className="relative w-[60%] max-w-sm md:max-w-md lg:max-w-lg aspect-video z-10">
        <video
          ref={videoRef}
          src="https://res.cloudinary.com/dxpwgum9x/video/upload/f_auto,q_auto:good,w_640/v1783128382/Firefly_Motion_graphics_intro_on_a_solid_pure_black_background._Cinematic_lighting._An_elegant_fema_scqake.mp4"
          autoPlay
          muted
          playsInline
          onEnded={handleExit}
          onPlay={(e) => {
            e.currentTarget.playbackRate = 2.35;
          }}
          className={`w-full h-full object-cover pointer-events-none transition-opacity duration-[800ms] ease-out ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      {/* Extreme Fine Ambient Light Grain Overlay inside Intro to establish prestige */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.035] bg-noise" />
    </div>
  );
}
