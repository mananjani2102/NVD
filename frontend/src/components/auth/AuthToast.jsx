import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle, Info, XCircle, X } from 'lucide-react';

const AuthToast = ({ message, type = 'error', onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (message) {
      // Small delay so the initial render is off-screen before transition starts
      const renderTimer = setTimeout(() => setIsVisible(true), 10);
      
      const dismissTimer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onClose, 300); // Wait for fade-out transition
      }, 5000);
      
      return () => {
        clearTimeout(renderTimer);
        clearTimeout(dismissTimer);
      };
    } else {
      setIsVisible(false);
    }
  }, [message, onClose]);

  if (!message) return null;

  const Icon = type === 'error' ? XCircle : type === 'success' ? CheckCircle : type === 'warning' ? AlertCircle : Info;
  const colors = {
    error: 'var(--chart-5)',
    success: 'var(--primary)',
    warning: 'var(--chart-4)',
    info: 'var(--foreground)',
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 24,
        right: 24,
        zIndex: 100,
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-md)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        padding: '16px',
        display: 'flex',
        alignItems: 'flex-start',
        gap: 12,
        width: 320,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(-16px)',
        transition: 'opacity 300ms ease, transform 300ms cubic-bezier(0.22, 1, 0.36, 1)',
        overflow: 'hidden',
      }}
    >
      <Icon size={18} color={colors[type]} style={{ flexShrink: 0, marginTop: 2 }} />
      <div style={{ flexGrow: 1 }}>
        <p style={{ margin: 0, fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 500, color: 'var(--foreground)' }}>
          {message}
        </p>
      </div>
      <button
        onClick={() => { setIsVisible(false); setTimeout(onClose, 300); }}
        type="button"
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted-foreground)', padding: 0 }}
      >
        <X size={16} />
      </button>

      {/* 5-second shrink progress bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          height: 2,
          background: colors[type],
          width: isVisible ? '0%' : '100%',
          transition: isVisible ? 'width 5000ms linear' : 'none',
        }}
      />
    </div>
  );
};

export default AuthToast;
\n\n// TODO: Implement core logic for AuthToast.jsx\n
