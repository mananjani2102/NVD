import { useRef, useEffect, useState, useCallback } from 'react';
import { Search, ShieldAlert, BarChart2 } from 'lucide-react';
import Logo from '../brand/Logo';

/* ═══════════════════════════════════════════════════════════════
   FEATURES — shared data used by the feature list
   ═══════════════════════════════════════════════════════════════ */
const features = [
  { Icon: Search, name: 'CVE Intelligence Search', desc: 'Query millions of records by severity, vendor, product, or CVE ID' },
  { Icon: ShieldAlert, name: 'CVSS Risk Scoring', desc: 'Full v2, v3.0, and v3.1 metric breakdowns with exploitability data' },
  { Icon: BarChart2, name: 'Threat Analytics', desc: 'Aggregated dashboards for severity trends, CWE patterns, and vendor exposure' },
];

/* ═══════════════════════════════════════════════════════════════
   PANEL BACKGROUND — layered SVG with parallax & radar sweep
   ═══════════════════════════════════════════════════════════════ */
const PanelBackground = ({ bgLayerRef, prefersReducedMotion }) => (
  <div
    ref={bgLayerRef}
    style={{
      position: 'absolute',
      inset: 0,
      zIndex: 0,
      transition: prefersReducedMotion
        ? 'none'
        : 'transform 400ms cubic-bezier(0.22, 1, 0.36, 1)',
    }}
  >
    <svg
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
      style={{ position: 'absolute', inset: 0 }}
    >
      <defs>
        <radialGradient id="abp-glow1" cx="30%" cy="70%" r="60%">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.12" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="abp-glow2" cx="80%" cy="20%" r="50%">
          <stop offset="0%" stopColor="#34D399" stopOpacity="0.08" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
        <pattern id="abp-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
          <circle cx="16" cy="16" r="1.5" fill="#ffffff" fillOpacity="0.03" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#abp-glow1)" />
      <rect width="100%" height="100%" fill="url(#abp-glow2)" />
      <rect width="100%" height="100%" fill="url(#abp-dots)" />
      <line x1="0" y1="0" x2="600" y2="900" stroke="#10B981" strokeWidth="1" opacity="0.06" />
      <line x1="200" y1="0" x2="800" y2="900" stroke="#10B981" strokeWidth="1" opacity="0.06" />
      <line x1="-200" y1="200" x2="400" y2="900" stroke="#10B981" strokeWidth="1" opacity="0.06" />
      <polygon
        points="560,180 490,301 350,301 280,180 350,59 490,59"
        fill="none"
        stroke="#34D399"
        strokeWidth="1.5"
        opacity="0.08"
      />
    </svg>

    {/* Radar sweep — conic gradient rotating around the hexagon center */}
    {!prefersReducedMotion && (
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '80%',
          width: 360,
          height: 360,
          marginTop: -180,
          marginLeft: -180,
          borderRadius: '50%',
          background: 'conic-gradient(from 0deg, transparent 0deg, rgba(16,185,129,0.12) 30deg, transparent 60deg)',
          animation: 'abp-radar-sweep 8s linear infinite',
          opacity: 0.15,
          pointerEvents: 'none',
        }}
      />
    )}
  </div>
);

/* ═══════════════════════════════════════════════════════════════
   LIVE DATA STRIP — count-up animation + pulsing dot
   ═══════════════════════════════════════════════════════════════ */
const LiveDataStrip = () => {
  const TARGET = 247892;
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 900;
    let start = null;
    let raf;

    const step = (ts) => {
      if (!start) start = ts;
      const elapsed = ts - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out: 1 - (1 - t)^3
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(TARGET * eased));
      if (progress < 1) raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14 }}>
      {/* Pulsing dot */}
      <span
        style={{
          display: 'inline-block',
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: 'var(--primary)',
          animation: 'abp-pulse-dot 2s ease-in-out infinite',
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          fontWeight: 500,
          color: 'var(--muted-foreground)',
          letterSpacing: '0.03em',
        }}
      >
        LIVE — {count.toLocaleString()} CVE records indexed
      </span>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════
   FEATURE ROW — with hover affordance (Step 4)
   ═══════════════════════════════════════════════════════════════ */
const FeatureRow = ({ Icon, name, desc }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
        transition: 'all 200ms ease',
        cursor: 'default',
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 'var(--radius-md)',
          background: 'var(--accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          border: `1px solid ${hovered ? 'var(--primary)' : 'rgba(16,185,129,0.2)'}`,
          transition: 'border-color 200ms ease',
        }}
      >
        <Icon size={18} style={{ color: 'var(--primary)' }} />
      </div>
      <div>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600, color: 'var(--foreground)' }}>
          {name}
        </div>
        <div style={{ fontSize: 12, color: 'var(--muted-foreground)', fontWeight: 400, marginTop: 2 }}>
          {desc}
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════
   AUTH BRAND PANEL — main exported component
   ═══════════════════════════════════════════════════════════════ */
const AuthBrandPanel = () => {
  const panelRef = useRef(null);
  const bgLayerRef = useRef(null);

  // Check for prefers-reduced-motion
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Cursor-tracked parallax (ref-based, no re-renders)
  const handleMouseMove = useCallback(
    (e) => {
      if (prefersReducedMotion || !bgLayerRef.current || !panelRef.current) return;
      const rect = panelRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const maxShift = 6; // px
      bgLayerRef.current.style.transform = `translate(${x * maxShift * 2}px, ${y * maxShift * 2}px)`;
    },
    [prefersReducedMotion]
  );

  const handleMouseLeave = useCallback(() => {
    if (bgLayerRef.current) {
      bgLayerRef.current.style.transform = 'translate(0, 0)';
    }
  }, []);

  return (
    <div
      ref={panelRef}
      className="hidden md:flex"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        width: '45%',
        maxWidth: 600,
        flexShrink: 0,
        position: 'relative',
        overflow: 'hidden',
        background: '#0F1115',
        borderRight: '1px solid var(--border)',
      }}
    >
      {/* ── Injected keyframes ────────────────────────────────── */}
      <style>{`
        @keyframes abp-radar-sweep {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes abp-pulse-dot {
          0%, 100% { opacity: 1; }
          50%      { opacity: 0.4; }
        }
        @keyframes abp-gradient-shift {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

      <PanelBackground bgLayerRef={bgLayerRef} prefersReducedMotion={prefersReducedMotion} />

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%',
          padding: '48px',
        }}
      >
        {/* ── Logo + Live Data Strip ─────────────────────────── */}
        <div>
          <Logo size={32} showWordmark={true} />
          <LiveDataStrip />
        </div>

        {/* ── Middle content ──────────────────────────────────── */}
        <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {/* Enterprise Cybersecurity label */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <span style={{ display: 'inline-block', width: 24, borderTop: '2px solid var(--chart-4)' }} />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.1em',
                color: 'var(--chart-4)',
                textTransform: 'uppercase',
              }}
            >
              Enterprise Cybersecurity
            </span>
          </div>

          {/* ── Headline (Step 5 — gradient treatment) ──────── */}
          <div style={{ lineHeight: 1.05, marginBottom: 24 }}>
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(36px, 4vw, 56px)',
                fontWeight: 700,
                color: 'var(--foreground)',
              }}
            >
              Secure.
            </div>
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(36px, 4vw, 56px)',
                fontWeight: 700,
                color: 'var(--foreground)',
              }}
            >
              Searchable.
            </div>
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(36px, 4vw, 56px)',
                fontWeight: 700,
                background: 'linear-gradient(90deg, var(--primary), var(--chart-4), var(--primary))',
                backgroundSize: '200% 100%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                animation: 'abp-gradient-shift 6s ease infinite',
              }}
            >
              Scalable.
            </div>
          </div>

          {/* Description */}
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 14,
              fontWeight: 400,
              color: 'var(--muted-foreground)',
              lineHeight: 1.6,
              maxWidth: 400,
            }}
          >
            Your centralized intelligence hub for tracking, analyzing, and correlating cybersecurity vulnerabilities at
            enterprise scale.
          </p>

          {/* ── Feature list (Step 4 — hover affordance) ─────── */}
          <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 24 }}>
            {features.map(({ Icon, name, desc }) => (
              <FeatureRow key={name} Icon={Icon} name={name} desc={desc} />
            ))}
          </div>
        </div>

        {/* ── Footer — copyright + system status (Step 6) ──── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted-foreground)' }}>
            © 2026 NVD Intelligence Platform. All rights reserved.
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              color: 'var(--muted-foreground)',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: 'var(--primary)',
                flexShrink: 0,
              }}
            />
            All systems operational
          </span>
        </div>
      </div>
    </div>
  );
};

export default AuthBrandPanel;
\n\n// TODO: Implement core logic for AuthBrandPanel.jsx\n
