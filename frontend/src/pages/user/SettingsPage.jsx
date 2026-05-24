/**
 * @module pages/Settings
 * @description User settings page with theme preferences, notification controls, and keyboard shortcut customization.
 */
import { useState, useEffect } from 'react';
import { Settings, Bell, Key, Shield, Download, Copy, RefreshCw, Trash2, Check, X, Sun, Moon } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../redux/store.js';
import { toggleDarkMode, selectIsDarkMode } from '../../redux/slices/uiSlice.js';
import { logout, selectUser } from '../../redux/slices/authSlice.js';
import { useNavigate } from 'react-router-dom';

// Settings page — manages theme, notifications, and display preferences with localStorage
const SettingsPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector(selectUser);
  const isDark = useAppSelector(selectIsDarkMode);

  
  const [toast, setToast] = useState(null);
  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  
  const [activeSection, setActiveSection] = useState('appearance');

  
  const [sidebarDefault, setSidebarDefault] = useState(
    localStorage.getItem('nvd_sidebar_default') || 'expanded'
  );
  const [density, setDensity] = useState(
    localStorage.getItem('nvd_density') || 'comfortable'
  );
  const [densityOpen, setDensityOpen] = useState(false);

  
  const [notifs, setNotifs] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('nvd_notifs') || 'null');
      return saved || { critical: true, high: true, weekly: false, vendor: true };
    } catch { return { critical: true, high: true, weekly: false, vendor: true }; }
  });

  
  const [apiKey] = useState('nvd_sk_' + 'x'.repeat(20));
  const [visibleKey, setVisibleKey] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);
  const [generatedKey, setGeneratedKey] = useState(null);

  
  const handleThemeToggle = (wantDark) => {
    if (wantDark !== isDark) {
      dispatch(toggleDarkMode());
      showToast(`Switched to ${wantDark ? 'dark' : 'light'} mode`);
    }
  };

  const handleSidebarDefault = (val) => {
    setSidebarDefault(val);
    localStorage.setItem('nvd_sidebar_default', val);
    showToast('Sidebar preference saved');
  };

  const handleDensity = (val) => {
    setDensity(val);
    setDensityOpen(false);
    localStorage.setItem('nvd_density', val);
    const map = { compact: '0.85rem', comfortable: '1rem', spacious: '1.2rem' };
    document.documentElement.style.setProperty('--density-base', map[val]);
    showToast('Display density updated');
  };

  const handleNotifToggle = (key) => {
    const updated = { ...notifs, [key]: !notifs[key] };
    setNotifs(updated);
    localStorage.setItem('nvd_notifs', JSON.stringify(updated));
    showToast(`${notifs[key] ? 'Disabled' : 'Enabled'} notification`);
  };

  const handleCopyKey = () => {
    const keyToCopy = generatedKey || apiKey;
    navigator.clipboard.writeText(keyToCopy);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
    showToast('API key copied to clipboard');
  };

  const handleRegenerateKey = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const newKey = 'nvd_sk_' + Array.from({ length: 32 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
    setGeneratedKey(newKey);
    setVisibleKey(true);
    showToast('New API key generated — save it now!', 'warning');
  };

  const handleExportData = () => {
    const exportData = {
      user: { name: user?.name, email: user?.email, role: user?.role },
      preferences: { theme: isDark ? 'dark' : 'light', density, sidebarDefault, notifications: notifs },
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nvd-platform-export.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Data exported successfully');
  };

  const handleClearHistory = () => {
    const keys = Object.keys(localStorage).filter(k => k.startsWith('nvd_search') || k.startsWith('nvd_recent'));
    keys.forEach(k => localStorage.removeItem(k));
    showToast('Search history cleared');
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This cannot be undone.')) {
      dispatch(logout());
      navigate('/login');
    }
  };

  
  const Toggle = ({ isOn, onToggle }) => (
    <div
      onClick={onToggle}
      style={{
        width: 44, height: 24, borderRadius: 12, cursor: 'pointer',
        background: isOn ? 'var(--primary)' : 'rgba(255,255,255,0.15)',
        position: 'relative', transition: 'background 200ms ease', flexShrink: 0,
      }}
    >
      <div style={{
        position: 'absolute', top: 3,
        left: isOn ? 23 : 3,
        width: 18, height: 18, borderRadius: '50%',
        background: 'white', transition: 'left 200ms ease',
        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
      }} />
    </div>
  );

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
      {toast && (
        <div style={{
          position: 'fixed', bottom: 24, right: 24, zIndex: 300,
          background: toast.type === 'warning' ? 'rgba(245,158,11,0.15)' : toast.type === 'success' ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)',
          border: `1px solid ${toast.type === 'warning' ? 'rgba(245,158,11,0.4)' : toast.type === 'success' ? 'rgba(16,185,129,0.4)' : 'rgba(239,68,68,0.4)'}`,
          color: toast.type === 'warning' ? '#f59e0b' : toast.type === 'success' ? '#10b981' : '#ef4444',
          borderRadius: 'var(--radius-lg)', padding: '10px 18px',
          fontSize: 13, fontWeight: 600, boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
        }}>
          {toast.msg}
        </div>
      )}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 18, fontWeight: 600, color: 'var(--foreground)', letterSpacing: '-0.01em', marginBottom: 4 }}>Settings</h1>
        <p style={{ fontSize: 13, color: 'var(--muted-foreground)' }}>Configure your platform preferences and notification settings.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 20, alignItems: 'start' }}>
        <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 8, position: 'sticky', top: 24 }}>
          {[
            { id: 'appearance', icon: <Settings size={14} />, label: 'Appearance' },
            { id: 'notifications', icon: <Bell size={14} />, label: 'Notifications' },
            { id: 'api', icon: <Key size={14} />, label: 'API Access' },
            { id: 'privacy', icon: <Shield size={14} />, label: 'Data & Privacy' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              style={{
                width: '100%', padding: '10px 12px', borderRadius: 'var(--radius-md)',
                display: 'flex', alignItems: 'center', gap: 9,
                fontSize: 13, fontWeight: 500, cursor: 'pointer', border: 'none',
                textAlign: 'left', marginBottom: 2, transition: 'all 150ms ease',
                background: activeSection === item.id ? 'rgba(16,185,129,0.1)' : 'transparent',
                color: activeSection === item.id ? 'var(--primary)' : 'var(--muted-foreground)',
                borderLeft: activeSection === item.id ? '3px solid var(--primary)' : '3px solid transparent',
              }}
            >
              {item.icon}{item.label}
            </button>
          ))}
        </div>
        <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
          {activeSection === 'appearance' && (
            <div>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--foreground)' }}>Appearance</div>
                <div style={{ fontSize: 13, color: 'var(--muted-foreground)', marginTop: 3 }}>Customize how the platform looks.</div>
              </div>
              <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--foreground)', marginBottom: 3 }}>Theme Preference</div>
                  <div style={{ fontSize: 12, color: 'var(--muted-foreground)' }}>Select your preferred color scheme.</div>
                </div>
                <div style={{ display: 'flex', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', overflow: 'hidden', flexShrink: 0 }}>
                  {[
                    { val: false, icon: <Sun size={13} />, label: 'Light' },
                    { val: true, icon: <Moon size={13} />, label: 'Dark' },
                  ].map(opt => (
                    <button
                      key={String(opt.val)}
                      onClick={() => handleThemeToggle(opt.val)}
                      style={{
                        padding: '7px 14px', border: 'none', cursor: 'pointer',
                        fontSize: 12, fontWeight: 500,
                        display: 'flex', alignItems: 'center', gap: 5,
                        background: isDark === opt.val ? 'var(--primary)' : 'transparent',
                        color: isDark === opt.val ? 'white' : 'var(--muted-foreground)',
                        transition: 'all 150ms ease',
                      }}
                    >
                      {opt.icon}{opt.label}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--foreground)', marginBottom: 3 }}>Sidebar Default State</div>
                  <div style={{ fontSize: 12, color: 'var(--muted-foreground)' }}>Set the default navigation sidebar state.</div>
                </div>
                <div style={{ display: 'flex', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', overflow: 'hidden', flexShrink: 0 }}>
                  {['expanded', 'collapsed'].map(val => (
                    <button
                      key={val}
                      onClick={() => handleSidebarDefault(val)}
                      style={{
                        padding: '7px 14px', border: 'none', cursor: 'pointer',
                        fontSize: 12, fontWeight: 500, textTransform: 'capitalize',
                        background: sidebarDefault === val ? 'var(--primary)' : 'transparent',
                        color: sidebarDefault === val ? 'white' : 'var(--muted-foreground)',
                        transition: 'all 150ms ease',
                      }}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ padding: '18px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--foreground)', marginBottom: 3 }}>Display Density</div>
                  <div style={{ fontSize: 12, color: 'var(--muted-foreground)' }}>Adjust the spacing between elements.</div>
                </div>
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  <button
                    onClick={() => setDensityOpen(p => !p)}
                    style={{
                      padding: '7px 14px', borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border)', background: 'var(--secondary)',
                      fontSize: 13, color: 'var(--foreground)', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', gap: 6, textTransform: 'capitalize',
                      minWidth: 130,
                    }}
                  >
                    {density} <span style={{ marginLeft: 'auto' }}>▾</span>
                  </button>
                  {densityOpen && (
                    <div style={{
                      position: 'absolute', right: 0, top: 'calc(100% + 4px)', zIndex: 50,
                      background: 'var(--card)', border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-lg)', padding: 4, minWidth: 130,
                      boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
                    }}>
                      {['compact', 'comfortable', 'spacious'].map(opt => (
                        <button
                          key={opt}
                          onClick={() => handleDensity(opt)}
                          style={{
                            width: '100%', padding: '8px 12px', border: 'none', cursor: 'pointer',
                            background: density === opt ? 'rgba(16,185,129,0.1)' : 'transparent',
                            color: density === opt ? 'var(--primary)' : 'var(--foreground)',
                            fontSize: 13, textAlign: 'left', borderRadius: 'var(--radius-md)',
                            textTransform: 'capitalize', fontWeight: density === opt ? 600 : 400,
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          }}
                        >
                          {opt}
                          {density === opt && <Check size={13} />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
          {activeSection === 'notifications' && (
            <div>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--foreground)' }}>Notifications</div>
                <div style={{ fontSize: 13, color: 'var(--muted-foreground)', marginTop: 3 }}>Control which alerts you receive.</div>
              </div>
              {[
                { key: 'critical', label: 'Critical CVE Alerts', desc: 'Immediate notifications for new critical vulnerabilities.' },
                { key: 'high', label: 'High Severity Alerts', desc: 'Notifications for high severity vulnerabilities.' },
                { key: 'weekly', label: 'Weekly Digest', desc: 'A summary email of all vulnerability activities.' },
                { key: 'vendor', label: 'Vendor Advisories', desc: 'Updates specific to your watched vendors.' },
              ].map((item, i, arr) => (
                <div
                  key={item.key}
                  style={{
                    padding: '18px 20px',
                    borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--foreground)', marginBottom: 3 }}>{item.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--muted-foreground)' }}>{item.desc}</div>
                  </div>
                  <Toggle isOn={notifs[item.key]} onToggle={() => handleNotifToggle(item.key)} />
                </div>
              ))}
            </div>
          )}
          {activeSection === 'api' && (
            <div>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--foreground)' }}>API Access</div>
                <div style={{ fontSize: 13, color: 'var(--muted-foreground)', marginTop: 3 }}>Manage your API credentials.</div>
              </div>
              <div style={{ padding: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--foreground)' }}>Platform API Key</div>
                    <div style={{ fontSize: 12, color: 'var(--muted-foreground)', marginTop: 3 }}>Use this key to authenticate external services.</div>
                  </div>
                  <button
                    onClick={handleRegenerateKey}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px',
                      border: '1px solid var(--border)', borderRadius: 'var(--radius-md)',
                      background: 'transparent', color: 'var(--muted-foreground)',
                      fontSize: 12, fontWeight: 500, cursor: 'pointer', transition: 'all 150ms ease',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.color = 'var(--primary)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted-foreground)'; }}
                  >
                    <RefreshCw size={13} /> Regenerate
                  </button>
                </div>

                {generatedKey && (
                  <div style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 'var(--radius-md)', padding: '10px 14px', marginBottom: 12, fontSize: 12, color: '#f59e0b' }}>
                    ⚠ New key generated. Copy it now — it will not be shown again.
                  </div>
                )}

                <div style={{
                  background: 'var(--secondary)', border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)', padding: '10px 14px',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
                    <Key size={14} style={{ color: 'var(--muted-foreground)', flexShrink: 0 }} />
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--foreground)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {visibleKey ? (generatedKey || apiKey) : (generatedKey || apiKey).replace(/(?<=nvd_sk_).+/, '•'.repeat(20))}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                    <button
                      onClick={() => setVisibleKey(p => !p)}
                      style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'transparent', cursor: 'pointer', fontSize: 13, color: 'var(--muted-foreground)' }}
                      title={visibleKey ? 'Hide' : 'Show'}
                    >
                      {visibleKey ? '○' : '●'}
                    </button>
                    <button
                      onClick={handleCopyKey}
                      style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'transparent', cursor: 'pointer', color: copiedKey ? 'var(--primary)' : 'var(--muted-foreground)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      title="Copy"
                    >
                      {copiedKey ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  </div>
                </div>

                <div style={{ marginTop: 14 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Last Used</div>
                  <div style={{ fontSize: 13, fontFamily: 'var(--font-mono)', color: 'var(--foreground)' }}>2026-06-08 09:14 UTC</div>
                </div>
              </div>
            </div>
          )}
          {activeSection === 'privacy' && (
            <div>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--foreground)' }}>Data & Privacy</div>
                <div style={{ fontSize: 13, color: 'var(--muted-foreground)', marginTop: 3 }}>Manage your data and account.</div>
              </div>
              {[
                {
                  icon: <Download size={15} />, label: 'Export My Data',
                  desc: 'Download all your platform activity and settings as JSON.',
                  btnLabel: 'Export', btnAction: handleExportData,
                  btnStyle: { border: '1px solid var(--border)', color: 'var(--foreground)' }
                },
                {
                  icon: <Trash2 size={15} />, label: 'Clear Search History',
                  desc: 'Remove all saved search queries and filter history.',
                  btnLabel: 'Clear', btnAction: handleClearHistory,
                  btnStyle: { border: '1px solid var(--border)', color: 'var(--foreground)' }
                },
                {
                  icon: <X size={15} />, label: 'Delete Account',
                  desc: 'Permanently remove your account and all associated data.',
                  btnLabel: 'Delete Account', btnAction: handleDeleteAccount,
                  btnStyle: { border: '1px solid rgba(239,68,68,0.4)', color: '#ef4444', background: 'rgba(239,68,68,0.05)' },
                  danger: true,
                },
              ].map((item, i, arr) => (
                <div
                  key={item.label}
                  style={{
                    padding: '18px 20px',
                    borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <span style={{ color: item.danger ? '#ef4444' : 'var(--muted-foreground)', marginTop: 1, flexShrink: 0 }}>{item.icon}</span>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500, color: item.danger ? '#ef4444' : 'var(--foreground)', marginBottom: 3 }}>{item.label}</div>
                      <div style={{ fontSize: 12, color: 'var(--muted-foreground)' }}>{item.desc}</div>
                    </div>
                  </div>
                  <button
                    onClick={item.btnAction}
                    style={{
                      padding: '7px 16px', borderRadius: 'var(--radius-md)',
                      background: 'transparent', fontSize: 13, fontWeight: 500,
                      cursor: 'pointer', transition: 'all 150ms ease', whiteSpace: 'nowrap',
                      flexShrink: 0, ...item.btnStyle,
                    }}
                    onMouseEnter={e => e.currentTarget.style.opacity = '0.8'}
                    onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                  >
                    {item.btnLabel}
                  </button>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
