import { X } from 'lucide-react';

const ShortcutKey = ({ children }) => (
  <kbd style={{
    fontFamily: 'var(--font-mono)',
    fontSize: 12,
    fontWeight: 600,
    background: 'var(--secondary)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    padding: '2px 6px',
    color: 'var(--foreground)',
    boxShadow: '0 1px 1px rgba(0,0,0,0.2)',
    margin: '0 2px'
  }}>
    {children}
  </kbd>
);

const ShortcutsModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="animate-fade-in"
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(4px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20
      }}
      onClick={onClose}
    >
      <div 
        className="card animate-slide-up"
        style={{ width: '100%', maxWidth: 500, overflow: 'hidden' }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ fontSize: 16, fontWeight: 600, color: 'var(--foreground)' }}>Keyboard Shortcuts</h2>
          <button 
            className="icon-btn" 
            onClick={onClose}
            style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--muted-foreground)' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--foreground)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--muted-foreground)'}
          >
            <X size={18} />
          </button>
        </div>
        
        <div style={{ padding: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 24 }}>
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 600, color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 }}>Navigation</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 13, color: 'var(--foreground)' }}>Go to Dashboard</span>
                  <div><ShortcutKey>g</ShortcutKey> then <ShortcutKey>d</ShortcutKey></div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 13, color: 'var(--foreground)' }}>Go to Vulnerabilities</span>
                  <div><ShortcutKey>g</ShortcutKey> then <ShortcutKey>v</ShortcutKey></div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 13, color: 'var(--foreground)' }}>Go to Global Search</span>
                  <div><ShortcutKey>g</ShortcutKey> then <ShortcutKey>s</ShortcutKey></div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 13, color: 'var(--foreground)' }}>Go to CVSS Calculator</span>
                  <div><ShortcutKey>g</ShortcutKey> then <ShortcutKey>c</ShortcutKey></div>
                </div>
              </div>
            </div>
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 600, color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 }}>Search</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 13, color: 'var(--foreground)' }}>Focus global search</span>
                  <div><ShortcutKey>Ctrl</ShortcutKey> + <ShortcutKey>K</ShortcutKey></div>
                </div>
              </div>
            </div>
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 600, color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 }}>General</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 13, color: 'var(--foreground)' }}>Show keyboard shortcuts</span>
                  <div><ShortcutKey>?</ShortcutKey></div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 13, color: 'var(--foreground)' }}>Close open modals</span>
                  <div><ShortcutKey>Esc</ShortcutKey></div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ShortcutsModal;
\n\n// TODO: Implement core logic for ShortcutsModal.jsx\n
