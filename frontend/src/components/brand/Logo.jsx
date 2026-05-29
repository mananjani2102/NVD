/**
 * Logo — "Security Prism" brand mark for NVD Platform.
 *
 * Inline SVG, no external assets or icon libraries.
 * An isometric cube/prism rendered as three diamond-shaped facets,
 * each at a different opacity of the primary brand color.
 * The three visible faces create a rich 3D effect and suggest
 * layered data infrastructure.
 *
 * The overall silhouette is a hexagon — a shape deeply associated
 * with cybersecurity — but presented as a dimensional object
 * rather than a flat outline.
 *
 * Props
 * ─────
 * size          — pixel size of the mark (default 32)
 * showWordmark  — render "NVD Platform" text beside the mark (default true)
 * className     — additional class(es) on the wrapper
 */

const Logo = ({ size = 32, showWordmark = true, className = '' }) => {
  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: size >= 28 ? 10 : 8,
        lineHeight: 1,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'block', flexShrink: 0 }}
        aria-hidden="true"
      >
        {/* ── Isometric Prism — three facets ─────────────────────── */}
        {/*
          Vertices of the hexagonal silhouette (32×32, centered at 16,16):
            Top:         (16, 3)
            Upper-right: (27.5, 9.5)
            Lower-right: (27.5, 22.5)
            Bottom:      (16, 29)
            Lower-left:  (4.5, 22.5)
            Upper-left:  (4.5, 9.5)
            Center:      (16, 16)
        */}

        {/* Top face — fully lit, brightest */}
        <path
          d="M 16 3 L 27.5 9.5 L 16 16 L 4.5 9.5 Z"
          fill="var(--primary)"
        />

        {/* Left face — medium shadow */}
        <path
          d="M 4.5 9.5 L 16 16 L 16 29 L 4.5 22.5 Z"
          fill="var(--primary)"
          opacity="0.6"
        />

        {/* Right face — deeper shadow */}
        <path
          d="M 16 16 L 27.5 9.5 L 27.5 22.5 L 16 29 Z"
          fill="var(--primary)"
          opacity="0.35"
        />
      </svg>

      {showWordmark && (
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: size >= 28 ? 14 : 12,
            fontWeight: 700,
            color: 'var(--foreground)',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}
        >
          NVD Platform
        </span>
      )}
    </span>
  );
};

export default Logo;
