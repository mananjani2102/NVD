import { useState, useEffect, useRef } from 'react';
import { Bell, Check, Trash2, ShieldAlert, AlertTriangle, Info } from 'lucide-react';

const INITIAL_NOTIFICATIONS = [
  { id: '1', type: 'critical', title: 'New Critical CVE', message: 'CVE-2026-3841 (CVSS 9.8) added — Apache Struts RCE', time: '2h ago', read: false },
  { id: '2', type: 'warning', title: 'Password Expiry', message: 'Your password expires in 10 days. Update it now.', time: '5h ago', read: false },
  { id: '3', type: 'info', title: 'Weekly Digest Ready', message: 'Your vulnerability summary for this week is ready.', time: '1d ago', read: true }
];

const NotificationCenter = () => {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const ref = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem('nvd_notifications');
    if (saved) {
      try {
        setNotifications(JSON.parse(saved));
      } catch {
        setNotifications(INITIAL_NOTIFICATIONS);
        localStorage.setItem('nvd_notifications', JSON.stringify(INITIAL_NOTIFICATIONS));
      }
    } else {
      setNotifications(INITIAL_NOTIFICATIONS);
      localStorage.setItem('nvd_notifications', JSON.stringify(INITIAL_NOTIFICATIONS));
    }
  }, []);

  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const saveNotifications = (newNotifs) => {
    setNotifications(newNotifs);
    localStorage.setItem('nvd_notifications', JSON.stringify(newNotifs));
  };

  const markAsRead = (id) => {
    saveNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllRead = () => {
    saveNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const clearAll = () => {
    saveNotifications([]);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const getIcon = (type) => {
    if (type === 'critical') return <ShieldAlert size={16} style={{ color: 'var(--destructive, #ef4444)' }} />;
    if (type === 'warning') return <AlertTriangle size={16} style={{ color: 'var(--warning, #f59e0b)' }} />;
    return <Info size={16} style={{ color: 'var(--info, #3b82f6)' }} />;
  };

  const getBorderColor = (type) => {
    if (type === 'critical') return 'var(--destructive, #ef4444)';
    if (type === 'warning') return 'var(--warning, #f59e0b)';
    return 'var(--info, #3b82f6)';
  };

  return (
    <div ref={ref} style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
      <button 
        onClick={() => setOpen(!open)}
        className="icon-btn" 
        aria-label="Notifications" 
        style={{ position: 'relative' }}
      >
        <Bell size={16} />
        {unreadCount > 0 && (
          <span style={{
            position: 'absolute', top: 2, right: 2, width: 14, height: 14, 
            background: 'var(--destructive, #ef4444)', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 9, fontWeight: 700, color: '#fff', border: '2px solid var(--card)'
          }}>
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="animate-slide-down" style={{
          position: 'absolute', top: '100%', right: 0, marginTop: 8,
          width: 360, maxHeight: 440, background: 'var(--card)',
          border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)',
          boxShadow: '0 10px 40px -10px rgba(0,0,0,0.5)', zIndex: 100,
          display: 'flex', flexDirection: 'column', overflow: 'hidden'
        }}>
          
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--foreground)', margin: 0 }}>Notifications</h3>
              {unreadCount > 0 && (
                <span style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--destructive, #ef4444)', padding: '2px 8px', borderRadius: 'var(--radius-sm)', fontSize: 11, fontWeight: 600 }}>
                  {unreadCount} new
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button onClick={markAllRead} style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 'none', color: 'var(--primary)', fontSize: 12, fontWeight: 500, cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'} onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}>
                <Check size={14} /> Mark all read
              </button>
            )}
          </div>

          <div style={{ flex: 1, overflowY: 'auto' }} className="custom-scrollbar">
            {notifications.length === 0 ? (
              <div style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--muted-foreground)' }}>
                <Bell size={32} style={{ opacity: 0.2, margin: '0 auto 12px' }} />
                <div style={{ fontSize: 14, fontWeight: 500 }}>All caught up!</div>
                <div style={{ fontSize: 12 }}>No new notifications.</div>
              </div>
            ) : (
              notifications.map((n) => (
                <div 
                  key={n.id}
                  onClick={() => markAsRead(n.id)}
                  style={{ 
                    padding: '16px 20px', 
                    borderBottom: '1px solid var(--border)',
                    borderLeft: `3px solid ${getBorderColor(n.type)}`,
                    background: n.read ? 'transparent' : 'var(--secondary)',
                    cursor: 'pointer', transition: 'background 0.2s',
                    display: 'flex', gap: 12, alignItems: 'flex-start'
                  }}
                  onMouseEnter={(e) => { if (n.read) e.currentTarget.style.background = 'var(--secondary)' }}
                  onMouseLeave={(e) => { if (n.read) e.currentTarget.style.background = 'transparent' }}
                >
                  <div style={{ marginTop: 2 }}>{getIcon(n.type)}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                      <div style={{ fontSize: 13, fontWeight: n.read ? 500 : 600, color: 'var(--foreground)' }}>{n.title}</div>
                      <div style={{ fontSize: 11, color: 'var(--muted-foreground)', whiteSpace: 'nowrap', marginLeft: 8 }}>{n.time}</div>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--muted-foreground)', lineHeight: 1.5 }}>{n.message}</div>
                  </div>
                </div>
              ))
            )}
          </div>

          {notifications.length > 0 && (
            <div style={{ padding: '12px 20px', borderTop: '1px solid var(--border)', textAlign: 'center', background: 'var(--secondary)' }}>
              <button onClick={clearAll} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', color: 'var(--muted-foreground)', fontSize: 12, fontWeight: 500, cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--foreground)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--muted-foreground)'}>
                <Trash2 size={14} /> Clear all
              </button>
            </div>
          )}

        </div>
      )}
    </div>
  );
};

export default NotificationCenter;
\n\n// TODO: Implement core logic for NotificationCenter.jsx\n
