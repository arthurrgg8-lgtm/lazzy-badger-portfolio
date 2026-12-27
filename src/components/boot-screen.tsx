"use client";

import { useEffect, useState, useCallback, useRef } from "react";

const diagnosticLines = [
  "Initializing secure handshake to badger-node-pi4...",
  "Loading interface: wlan0mon (Ralink RT3070)...",
  "Checking packet injection capabilities... ACTIVE.",
  "Retrieving local target databases (DoD scope, corporate VDP)...",
  "Auditing configuration states (GraphQL endpoints, Next.js configs)...",
  "System integrity checks: SECURE.",
  "Access granted. Initializing portfolio core..."
];

export function BootScreen({ onComplete }: { onComplete: () => void }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const launchedRef = useRef(false);
  const fadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const visibleLines = diagnosticLines.slice(0, visibleCount);
  const readyToLaunch = progress === 100 && visibleCount >= diagnosticLines.length;

  const handleLaunch = useCallback(() => {
    if (launchedRef.current) return;
    launchedRef.current = true;
    setIsFading(true);
    fadeTimerRef.current = setTimeout(() => {
      onComplete();
    }, 350);
  }, [onComplete]);

  useEffect(() => {
    return () => {
      if (fadeTimerRef.current) {
        clearTimeout(fadeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleLaunch();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleLaunch]);

  // Auto-launch once diagnostic sequence completes
  useEffect(() => {
    if (readyToLaunch) {
      const autoTimer = setTimeout(() => {
        handleLaunch();
      }, 900);
      return () => clearTimeout(autoTimer);
    }
  }, [readyToLaunch, handleLaunch]);

  // Safety fallback: guaranteed entrance after 3.2s so no user is ever locked on loading
  useEffect(() => {
    const safetyTimer = setTimeout(() => {
      handleLaunch();
    }, 3200);
    return () => clearTimeout(safetyTimer);
  }, [handleLaunch]);

  useEffect(() => {
    // 1. Diagnostics printing timeline
    const printInterval = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= diagnosticLines.length) {
          clearInterval(printInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 180);

    // 2. Progress bar loader
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        // Random progress jumps
        const jump = Math.floor(Math.random() * 8) + 5;
        return Math.min(100, prev + jump);
      });
    }, 60);

    return () => {
      clearInterval(printInterval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <div
      onClick={handleLaunch}
      className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#030406] p-4 sm:p-6 font-mono text-[10px] sm:text-[11px] leading-relaxed tracking-wider text-[var(--cream)] transition-all duration-700 ease-in-out md:p-12 cursor-pointer ${
        isFading ? "pointer-events-none scale-105 opacity-0 blur-md" : "opacity-100"
      }`}
    >
      {/* CRT Scanline & Screen Noise HUD overlays */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.25)_51%)] bg-[length:100%_4px] mix-blend-overlay" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(215,181,109,0.03),transparent_75%)]" />

      {/* Concentric Tech HUD Circles in Background */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden flex items-center justify-center opacity-[0.03] select-none">
        <div className="absolute w-[90vmin] h-[90vmin] rounded-full border border-dashed border-[var(--gold)] animate-[hud-spin_45s_infinite_linear]" />
        <div className="absolute w-[68vmin] h-[68vmin] rounded-full border border-[var(--gold)] border-double" />
        <div className="absolute w-[46vmin] h-[46vmin] rounded-full border border-dashed border-[var(--gold)] animate-[hud-spin-rev_25s_infinite_linear]" />
        <div className="absolute w-[24vmin] h-[24vmin] rounded-full border border-[var(--gold)]" />
        
        {/* Crosshair sweep grids */}
        <div className="absolute w-[95vmin] h-[1px] bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent" />
        <div className="absolute h-[95vmin] w-[1px] bg-gradient-to-b from-transparent via-[var(--gold)] to-transparent" />
      </div>


      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-[var(--gold)]/10 pb-3 sm:pb-4">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="h-1.5 w-1.5 sm:h-2 sm:w-2 animate-ping rounded-full bg-[var(--gold)]" />
          <span className="font-semibold uppercase tracking-[0.16em] sm:tracking-[0.24em] text-[var(--gold)] text-[10px] sm:text-[11px]">BADGERSEC SHELL v1.4.0</span>
        </div>
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleLaunch();
            }}
            className="rounded border border-[var(--gold)]/30 bg-[var(--gold)]/10 px-2.5 py-1 sm:px-3 sm:py-1.5 text-[8.5px] sm:text-[9px] uppercase tracking-widest text-[var(--gold)] hover:bg-[var(--gold)] hover:text-black transition-colors cursor-pointer flex items-center gap-1.5"
            title="Launch system"
          >
            <span>[ ESC // LAUNCH SYSTEM ]</span>
          </button>
          <div className="text-[9px] sm:text-[10px] text-white/30 hidden sm:block">
            ADDR: 192.168.1.137 // INTRUDER_LOG: ACTIVE
          </div>
        </div>
      </div>

      {/* Main Terminal Feed */}
      <div className="my-auto max-w-4xl space-y-3 font-mono md:pl-6">
        {visibleLines.map((line, idx) => (
          <div className="flex items-start gap-3" key={idx}>
            <span className="shrink-0 text-[var(--gold)] select-none">
              {idx === diagnosticLines.length - 1 ? "✓" : "⚡"}
            </span>
            <p className={idx === diagnosticLines.length - 1 ? "text-[var(--gold)] font-semibold" : "text-white/80"}>
              {line}
            </p>
          </div>
        ))}
        {visibleLines.length < diagnosticLines.length && (
          <div className="flex items-center gap-1 pl-6">
            <span className="h-3 w-1.5 animate-pulse bg-[var(--cream)]" />
          </div>
        )}
      </div>

      {/* Bottom Progress & Compulsory Audio Launch Block */}
      <div className="border-t border-[var(--gold)]/10 pt-4 sm:pt-6">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em]">
            <span className="text-white/40">
              {readyToLaunch ? "SYSTEM READY // AUTHORIZATION GRANTED" : "Loading Core Suite"}
            </span>
            <span className="font-bold text-[var(--gold)]">{progress}%</span>
          </div>
          {/* Custom Golden Bar */}
          <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/[0.04] border border-white/5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[rgba(215,181,109,0.4)] to-[var(--gold)] transition-all duration-300 ease-out shadow-[0_0_8px_var(--gold)]"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Launch Gate */}
          <div className="mt-2 flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
            <div className="font-mono text-[9px] text-white/50 flex items-center gap-2 text-center sm:text-left">
              <span className="h-2 w-2 rounded-full bg-[var(--gold)] animate-pulse shrink-0" />
              <span>CLICK TO ENTER SYSTEM</span>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleLaunch();
              }}
              className="w-full sm:w-auto rounded-full border border-[var(--gold)] bg-[var(--gold)]/20 hover:bg-[var(--gold)] hover:text-black px-6 py-2.5 sm:px-8 sm:py-2.5 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[var(--gold)] shadow-[0_0_25px_rgba(215,181,109,0.35)] transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 active:scale-95 animate-pulse"
            >
              <span>▶</span>
              <span>INITIALIZE SYSTEM</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
