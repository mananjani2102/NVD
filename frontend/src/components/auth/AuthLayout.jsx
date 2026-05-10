import { useRef, useEffect } from 'react';
import AuthBrandPanel from './AuthBrandPanel';
import AuthToast from './AuthToast';

const AuthLayout = ({ children, isExiting, error, onCloseError }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    let ticking = false;
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const rect = containerRef.current.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          containerRef.current.style.setProperty('--mouse-x', `${x}px`);
          containerRef.current.style.setProperty('--mouse-y', `${y}px`);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; clip-path: inset(100% 0 0 0); transform: translateY(12px); }
          to { opacity: 1; clip-path: inset(-20% -20% -20% -20%); transform: translateY(0); }
        }
        @keyframes auth-shake {
          0% { transform: translateX(0); }
          20% { transform: translateX(-6px); }
          40% { transform: translateX(6px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
          100% { transform: translateX(0); }
        }
        @keyframes auth-enter-right {
          from { opacity: 0; transform: translateX(24px) scale(0.98); }
          to { opacity: 1; transform: translateX(0) scale(1); }
        }
        @keyframes auth-exit-left {
          from { opacity: 1; transform: translateX(0) scale(1); }
          to { opacity: 0; transform: translateX(-24px) scale(0.98); }
        }
        @keyframes float-aurora-1 {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-100px, 80px) scale(1.05); }
          100% { transform: translate(50px, 40px) scale(0.95); }
        }
        @keyframes float-aurora-2 {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(80px, -100px) scale(0.95); }
          100% { transform: translate(-40px, -50px) scale(1.05); }
        }
        
        html,body,#root{height:100%;margin:0}
        .auth-root{display:flex;height:100vh;width:100vw;overflow:hidden;background:#050505;}
        
        .aurora-bg {
          position: absolute;
          inset: 0;
          overflow: hidden;
          z-index: 0;
          pointer-events: none;
        }

        .aurora-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          -webkit-filter: blur(120px);
          opacity: 0.12; /* Very subtle */
        }

        .orb-1 {
          width: 60vw;
          height: 60vh;
          background: rgba(16, 185, 129, 0.8);
          top: -20vh;
          right: -10vw;
          animation: float-aurora-1 25s infinite ease-in-out alternate;
        }

        .orb-2 {
          width: 50vw;
          height: 50vh;
          background: rgba(16, 185, 129, 0.5);
          bottom: -15vh;
          left: 5vw;
          animation: float-aurora-2 30s infinite ease-in-out alternate-reverse;
        }

        /* Ambient glow tracking mouse */
        .mouse-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            800px circle at var(--mouse-x, 50vw) var(--mouse-y, 50vh),
            rgba(255, 255, 255, 0.02),
            transparent 40%
          );
          pointer-events: none;
          z-index: 1;
        }
      `}</style>

      <AuthToast message={error} onClose={onCloseError} />

      <div className="auth-root">
        <AuthBrandPanel />
        <div
          ref={containerRef}
          style={{
            flex: 1,
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            overflow: 'hidden',
          }}
        >
          {/* Professional Aurora Background */}
          <div className="aurora-bg">
            <div className="aurora-orb orb-1" />
            <div className="aurora-orb orb-2" />
          </div>
          
          <div className="mouse-glow" />
          
          <div 
            style={{ 
              position: 'relative',
              zIndex: 10,
              width: '100%',
              maxWidth: 360,
              animation: isExiting ? 'auth-exit-left 150ms cubic-bezier(0.4, 0, 1, 1) forwards' : 'auth-enter-right 250ms cubic-bezier(0, 0, 0.2, 1) 50ms both'
            }}
          >
            {children}
          </div>
        </div>
      </div>
    </>
  );
};

export default AuthLayout;
\n\n// TODO: Implement core logic for AuthLayout.jsx\n
