import { useState, useRef } from 'react';

const Spinner = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ animation: 'spin 0.7s linear infinite' }}>
    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="28" strokeDashoffset="8" />
  </svg>
);

const AuthButton = ({ isLoading, disabled = false, text, loadingText }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [shimmerKey, setShimmerKey] = useState(0);
  const [ripples, setRipples] = useState([]);
  const buttonRef = useRef(null);

  const isDisabled = isLoading || disabled;

  const handleMouseEnter = () => {
    if (isDisabled) return;
    setIsHovered(true);
    setShimmerKey(k => k + 1);
  };

  const handleMouseDown = (e) => {
    if (isDisabled) return;
    setIsPressed(true);

    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const newRipple = { x, y, id: Date.now() };
      setRipples((prev) => [...prev, newRipple]);

      setTimeout(() => {
        setRipples((prev) => prev.filter(r => r.id !== newRipple.id));
      }, 600);
    }
  };

  return (
    <>
      <style>{`
        @keyframes auth-shimmer-sweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes liquid-fill {
          0% { width: 0px; height: 0px; opacity: 0.6; }
          100% { width: 400px; height: 400px; opacity: 0; }
        }
      `}</style>
      <button
        ref={buttonRef}
        type="submit"
        disabled={isDisabled}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => { setIsHovered(false); setIsPressed(false); }}
        onMouseDown={handleMouseDown}
        onMouseUp={() => !isDisabled && setIsPressed(false)}
        style={{
          position: 'relative',
          overflow: 'hidden',
          marginTop: 24, 
          width: '100%', 
          height: 40, 
          border: 'none', 
          cursor: isDisabled ? 'not-allowed' : 'pointer',
          background: 'var(--primary)', 
          borderRadius: 'var(--radius-md)', 
          fontFamily: 'var(--font-sans)', 
          fontSize: 13, 
          fontWeight: 600,
          color: 'var(--primary-foreground)', 
          opacity: isDisabled ? 0.75 : 1,
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          gap: 8,
          transform: isPressed ? 'scale(0.98)' : isHovered ? 'scale(1.01)' : 'scale(1)',
          boxShadow: isHovered && !isPressed ? '0 8px 24px rgba(16,185,129,0.3)' : 'none',
          transition: isPressed ? 'transform 100ms ease' : 'transform 200ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 200ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        {/* Shimmer sweep layer */}
        {!isDisabled && (
          <span
            key={shimmerKey}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'linear-gradient(45deg, transparent 0%, rgba(255,255,255,0.1) 45%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0.1) 55%, transparent 100%)',
              transform: 'translateX(-100%)',
              animation: isHovered ? 'auth-shimmer-sweep 600ms ease forwards' : 'none',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
        )}

        {/* Liquid Ripples */}
        {!isDisabled && ripples.map((ripple) => (
          <span
            key={ripple.id}
            style={{
              position: 'absolute',
              top: ripple.y,
              left: ripple.x,
              width: 0,
              height: 0,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 80%)',
              transform: 'translate(-50%, -50%)',
              animation: 'liquid-fill 600ms cubic-bezier(0.4, 0, 0.2, 1) forwards',
              pointerEvents: 'none',
              zIndex: 2,
            }}
          />
        ))}
        
        <span style={{ position: 'relative', zIndex: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
          {isLoading ? (<><Spinner /> {loadingText}</>) : text}
        </span>
      </button>
    </>
  );
};

export default AuthButton;
\n\n// TODO: Implement core logic for AuthButton.jsx\n
