"use client";

import { animate, useReducedMotion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";

const CENTER = { x: 120, y: 116 };
const RADIUS = 88;
const STROKE = 16;

// Score bands on the 0–100 semicircle: High Support (<50), Needs Prep (50–69),
// Nearly There (70–84), Rent Ready (85–100).
const BANDS = [
  { start: 0, end: 48.5, track: "#f3d5d1" },
  { start: 51.5, end: 68.5, track: "#f6dfad" },
  { start: 71.5, end: 83.5, track: "#cdd9fa" },
  { start: 86.5, end: 100, track: "#bde5d4" },
];

export function scoreLevel(score: number) {
  if (score >= 85) {
    return {
      stroke: "#0e6b4a",
      glow: "rgba(14, 107, 74, 0.28)",
      soft: "var(--good-soft)",
      text: "var(--good)",
    };
  }
  if (score >= 70) {
    return {
      stroke: "#2447d6",
      glow: "rgba(36, 71, 214, 0.28)",
      soft: "var(--accent-soft)",
      text: "var(--accent-dark)",
    };
  }
  if (score >= 50) {
    return {
      stroke: "#b86b00",
      glow: "rgba(184, 107, 0, 0.28)",
      soft: "var(--warn-soft)",
      text: "var(--warn)",
    };
  }
  return {
    stroke: "#b83a2c",
    glow: "rgba(184, 58, 44, 0.28)",
    soft: "var(--bad-soft)",
    text: "var(--bad)",
  };
}

function pointOnArc(score: number, radius: number) {
  const clamped = Math.max(0, Math.min(100, score));
  const angle = Math.PI * (1 - clamped / 100);
  return {
    x: CENTER.x + radius * Math.cos(angle),
    y: CENTER.y - radius * Math.sin(angle),
  };
}

function describeArc(startScore: number, endScore: number, radius = RADIUS) {
  const start = pointOnArc(startScore, radius);
  const end = pointOnArc(endScore, radius);
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 0 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

const FULL_ARC = describeArc(0, 100);

export function ScoreGauge({
  score,
  label,
  size = "md",
  showPill = false,
}: {
  // null shows an empty dial, for when there is nothing to score yet.
  score: number | null;
  label?: string;
  size?: "md" | "lg";
  /** Renders the color-coded status chip cleanly inside the gauge footer. */
  showPill?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const filterId = useId();
  const target = score ?? 0;
  const [animated, setAnimated] = useState(target);
  const shownRef = useRef(target);
  const shown = reduceMotion ? target : animated;

  useEffect(() => {
    if (reduceMotion) {
      shownRef.current = target;
      return;
    }

    const controls = animate(shownRef.current, target, {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (value) => {
        shownRef.current = value;
        setAnimated(value);
      },
    });

    return () => controls.stop();
  }, [target, reduceMotion]);

  const level = scoreLevel(target);
  const knob = pointOnArc(shown, RADIUS);
  const startLabel = pointOnArc(0, RADIUS);
  const endLabel = pointOnArc(100, RADIUS);

  return (
    <div
      className={`mx-auto flex w-full flex-col items-center ${
        size === "lg" ? "max-w-[20.5rem]" : "max-w-[16.5rem]"
      }`}
    >
      <div className="relative w-full">
        <svg
          viewBox="0 0 240 144"
          className="block w-full overflow-visible"
          role="img"
          aria-label={
            score === null
              ? "Rent readiness score not calculated yet"
              : `Rent readiness score ${score} out of 100${label ? `, ${label}` : ""}`
          }
        >
          <defs>
            <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor={level.glow} />
            </filter>
          </defs>

          {/* Subtle segmented 4-band background track */}
          {BANDS.map((band) => (
            <path
              key={band.start}
              d={describeArc(band.start, band.end)}
              fill="none"
              stroke={band.track}
              strokeWidth={STROKE}
              strokeLinecap="round"
            />
          ))}

          {/* Active progress arc & precision indicator dot */}
          {score !== null ? (
            <>
              <path
                d={FULL_ARC}
                fill="none"
                stroke={level.stroke}
                strokeWidth={STROKE}
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray={`${Math.max(shown, 0.5)} 100`}
                filter={`url(#${filterId})`}
                style={{ transition: reduceMotion ? undefined : "stroke 280ms ease" }}
              />
              <circle
                cx={knob.x}
                cy={knob.y}
                r="8"
                fill="#ffffff"
                stroke={level.stroke}
                strokeWidth="3.5"
                style={{ transition: reduceMotion ? undefined : "stroke 280ms ease" }}
              />
            </>
          ) : null}

          {/* Crisp 0 and 100 scale anchors */}
          <text
            x={startLabel.x}
            y={138}
            textAnchor="middle"
            className="fill-[var(--muted)] text-[11px] font-semibold [font-variant-numeric:tabular-nums]"
          >
            0
          </text>
          <text
            x={endLabel.x}
            y={138}
            textAnchor="middle"
            className="fill-[var(--muted)] text-[11px] font-semibold [font-variant-numeric:tabular-nums]"
          >
            100
          </text>
        </svg>

        {/* Visually centered score readout inside the arch */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-[16%] flex flex-col items-center justify-end text-center"
          aria-hidden="true"
        >
          <p
            className={`font-extrabold leading-none tracking-[-0.04em] text-ink [font-variant-numeric:tabular-nums] ${
              size === "lg" ? "text-[3.5rem] sm:text-[3.75rem]" : "text-[2.85rem] sm:text-[3.1rem]"
            }`}
          >
            {score === null ? "–" : Math.round(shown)}
          </p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
            out of 100
          </p>
        </div>
      </div>

      {showPill && score !== null && label ? (
        <span
          className="status-chip mt-1"
          style={{ background: level.soft, color: level.text }}
        >
          {label}
        </span>
      ) : null}
    </div>
  );
}
