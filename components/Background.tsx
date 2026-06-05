// Global animated "dark-techy" backdrop rendered behind all content.
// Pure CSS animations (GPU-friendly) — no JS, no layout cost. Sits fixed at -z-10.

// Deterministic particle set (no Math.random → no hydration mismatch).
const PARTICLES = Array.from({ length: 36 }, (_, i) => {
  const left = (i * 53) % 100; // spread horizontally
  const top = (i * 37 + 11) % 100; // spread vertically
  const size = 1.5 + ((i * 7) % 3); // 1.5–3.5px
  const delay = (i % 9) * 0.6; // staggered twinkle
  const duration = 3 + (i % 5); // 3–7s
  const cyan = i % 3 !== 0; // mostly cyan, some violet
  return { left, top, size, delay, duration, cyan };
});

export default function Background() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Base deep-space gradient (dark navy, not flat black) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,#10182e_0%,#0a1020_40%,#05070f_70%,#02030a_100%)]" />

      {/* Drifting nebula orbs — bright enough to read on dark */}
      <div className="absolute left-[6%] top-[8%] h-[44vw] w-[44vw] animate-drift-a rounded-full bg-accent-cyan/30 blur-[110px]" />
      <div className="absolute right-[4%] top-[26%] h-[40vw] w-[40vw] animate-drift-b rounded-full bg-accent-violet/30 blur-[110px]" />
      <div className="absolute bottom-[4%] left-[30%] h-[38vw] w-[38vw] animate-drift-c rounded-full bg-accent-blue/25 blur-[120px]" />

      {/* Slow rotating conic sheen for a subtle "scanning" energy */}
      <div className="absolute left-1/2 top-1/2 h-[140vmax] w-[140vmax] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(34,211,238,0.06)_60deg,transparent_120deg,rgba(168,85,247,0.06)_240deg,transparent_300deg)]" />

      {/* Glowing cyan tech grid — clearly visible, slowly panning */}
      <div
        className="absolute inset-0 animate-grid-pan [mask-image:radial-gradient(ellipse_at_center,black_5%,transparent_85%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(34,211,238,0.10) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.10) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Twinkling particle field */}
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full animate-twinkle"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.cyan ? "#22d3ee" : "#a855f7",
            boxShadow: p.cyan
              ? "0 0 6px 1px rgba(34,211,238,0.6)"
              : "0 0 6px 1px rgba(168,85,247,0.6)",
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}

      {/* Moving scanline sweep */}
      <div className="absolute inset-x-0 top-0 h-[2px] animate-scan bg-gradient-to-r from-transparent via-accent-cyan/50 to-transparent" />

      {/* Soft vignette to keep foreground text readable */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(2,3,10,0.55)_100%)]" />
    </div>
  );
}
