import type { ReactNode } from "react";

/** The line icons of the Shabbat weekend, drawn as in the client's design (2026-11-30): thin outlines in one colour. */
const PATHS: Record<string, ReactNode> = {
  key: (
    <>
      <circle cx="42" cy="22" r="11" />
      <circle cx="45" cy="19" r="2.5" />
      <path d="M34 30 14 50v6h8v-5h5v-5h5l9-9" />
    </>
  ),
  candlesticks: (
    <>
      {[20, 44].map((x) => (
        <g key={x}>
          <path d={`M${x} 6c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9Z`} />
          <path d={`M${x - 3} 22h6v16h-6zM${x - 6} 38h12M${x} 38v14M${x - 4} 45h8M${x - 9} 57c1-4 5-5 9-5s8 1 9 5Z`} />
        </g>
      ))}
    </>
  ),
  challah: (
    <>
      {[17, 47].map((x) => (
        <g key={x}>
          <path d={`M${x} 6c2.5 3.5 4 5 4 7.5a4 4 0 0 1-8 0c0-2.5 1.5-4 4-7.5Z`} />
          <path d={`M${x} 21v17`} />
        </g>
      ))}
      <path d="M7 47c0-6 5-9 10-8 2-5 8-7 13-5 4-3 11-2 14 3 7-1 13 4 13 10 0 7-11 10-25 10S7 54 7 47Z" />
      <path d="M17 39c5 3 8 9 8 16M30 34c6 4 10 12 9 22M44 37c5 3 8 9 7 17" />
    </>
  ),
  daybreak: (
    <>
      <path d="M18 40a14 14 0 0 1 28 0" />
      <path d="M32 9v10M13 18l7 8M51 18l-7 8M5 32l9 4M59 32l-9 4M7 40h50M14 48h36M21 56h22" />
    </>
  ),
  plate: (
    <>
      <circle cx="33" cy="32" r="19" />
      <circle cx="33" cy="32" r="12" />
      <path d="M4 10v12a4 4 0 0 0 8 0V10M8 10v44" />
      <path d="M60 54V10c-4 5-5 13-5 20 0 3 2 4 5 4" />
    </>
  ),
  havdalah: (
    <>
      <path d="M9 25h24c0 11-5 17-12 17S9 36 9 25ZM21 42v14M12 57h18" />
      <path d="M47 6c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9Z" />
      <path d="M43 23v35M51 23v35M43 27l8 9-8 9 8 9M51 27l-8 9 8 9-8 9" />
    </>
  ),
};

export function CasaNizucShabbatIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}
