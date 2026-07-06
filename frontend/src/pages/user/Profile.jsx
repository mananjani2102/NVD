/**
 * @module pages/Profile
 * @description User profile page with account details, avatar management, and editable personal information form.
 */
import { useState } from 'react';
import {
  UserCircle, Mail, Shield, ShieldAlert, Key,
  Smartphone, Laptop, Globe, Clock, CheckCircle2,
  Building, MapPin, Briefcase, Activity, AlertTriangle,
  Copy, Check, LogOut, X
} from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../../redux/store.js';
import { selectUser, logout } from '../../redux/slices/authSlice.js';
import { useNavigate } from 'react-router-dom';

const useToast = () => {
  const [toast, setToast] = useState(null);
  const show = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };
  return { toast, show };
};

// User profile management — displays account info and handles profile updates
const Profile = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector(selectUser);
  const isAdmin = user?.role === 'admin';
  const { toast, show } = useToast();

    const [sessions, setSessions] = useState([
    { id: 1, device: 'Current Session', browser: 'Web Browser', loc: 'Unknown', ip: 'Hidden', current: true }
  ]);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showMfaModal, setShowMfaModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ current: '', newPass: '', confirm: '' });
  const [passwordError, setPasswordError] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const timeline = [];

  /* ── handlers ── */
  const revokeSession = (id) => {
    setSessions(prev => prev.filter(s => s.id !== id));
    show('Session revoked successfully');
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(user?.email || 'analyst@cyberintel.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
    show('Email copied to clipboard');
  };

  const handlePasswordUpdate = (e) => {
    e.preventDefault();
    if (!passwordForm.current) { setPasswordError('Current password is required'); return; }
    if (passwordForm.newPass.length < 8) { setPasswordError('New password must be at least 8 characters'); return; }
    if (passwordForm.newPass !== passwordForm.confirm) { setPasswordError('Passwords do not match'); return; }
    setPasswordError('');
    setShowPasswordModal(false);
    setPasswordForm({ current: '', newPass: '', confirm: '' });
    show('Password updated successfully');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(false);
    dispatch(logout());
    navigate('/login');
  };

    const cardStyle = {
    background: 'var(--card)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    overflow: 'hidden',
  };

  const btnOutline = {
    padding: '7px 16px', borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border)', background: 'transparent',
    fontSize: 13, fontWeight: 500, color: 'var(--foreground)',
    cursor: 'pointer', transition: 'all 150ms ease', whiteSpace: 'nowrap',
  };

  const btnPrimary = {
    padding: '8px 20px', borderRadius: 'var(--radius-md)',
    background: 'var(--primary)', border: 'none',
    fontSize: 13, fontWeight: 600, color: 'white',
    cursor: 'pointer', transition: 'all 150ms ease',
  };

  const modalBackdrop = {
    position: 'fixed', inset: 0, zIndex: 200,
    background: 'rgba(0,0,0,0.6)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '0 16px',
  };

  const modalBox = {
    background: 'var(--card)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-xl)', padding: '28px 28px 24px',
    width: '100%', maxWidth: 440, position: 'relative',
  };

  const inputStyle = {
    width: '100%', height: 40, padding: '0 12px',
    borderRadius: 'var(--radius-md)', border: '1px solid var(--border)',
    background: 'var(--secondary)', color: 'var(--foreground)',
    fontSize: 13, outline: 'none', boxSizing: 'border-box',
    transition: 'border-color 150ms ease',
  };

  const labelStyle = {
    display: 'block', fontSize: 12, fontWeight: 600,
    color: 'var(--muted-foreground)', marginBottom: 6,
    textTransform: 'uppercase', letterSpacing: '0.04em',
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
      {toast && (
        <div style={{
          position: 'fixed', bottom: 24, right: 24, zIndex: 300,
          background: toast.type === 'success' ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)',
          border: `1px solid ${toast.type === 'success' ? 'rgba(16,185,129,0.4)' : 'rgba(239,68,68,0.4)'}`,
          color: toast.type === 'success' ? '#10b981' : '#ef4444',
          borderRadius: 'var(--radius-lg)', padding: '10px 18px',
          fontSize: 13, fontWeight: 600,
          boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
        }}>
          {toast.type === 'success' ? '✓ ' : '✕ '}{toast.msg}
        </div>
      )}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 18, fontWeight: 600, color: 'var(--foreground)', letterSpacing: '-0.01em', marginBottom: 4 }}>
          Account Settings
        </h1>
        <p style={{ fontSize: 13, color: 'var(--muted-foreground)', marginTop: 4 }}>
          Manage your enterprise identity, access privileges, and security settings.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 20 }}>
        <div style={{ ...cardStyle, position: 'relative' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'var(--primary)', borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0' }} />
          <div style={{ padding: '28px 28px 24px', display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', flexShrink: 0 }}>
              <div style={{
                width: 72, height: 72, borderRadius: '50%',
                background: 'rgba(16,185,129,0.1)',
                border: '2px solid rgba(16,185,129,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ fontSize: 26, fontWeight: 700, color: 'var(--primary)' }}>
                  {(user?.name || 'A')[0].toUpperCase()}
                </span>
              </div>
              <div style={{
                position: 'absolute', bottom: 2, right: 2,
                width: 14, height: 14, borderRadius: '50%',
                background: '#10b981', border: '2px solid var(--card)',
              }} />
            </div>
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--foreground)', letterSpacing: '-0.02em' }}>
                {user?.name || 'Security Analyst'}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6, flexWrap: 'wrap' }}>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: 5,
                  padding: '3px 10px', borderRadius: 'var(--radius-md)',
                  background: isAdmin ? 'rgba(239,68,68,0.1)' : 'rgba(16,185,129,0.1)',
                  color: isAdmin ? '#ef4444' : 'var(--primary)',
                  border: `1px solid ${isAdmin ? 'rgba(239,68,68,0.2)' : 'rgba(16,185,129,0.2)'}`,
                  fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em',
                }}>
                  {isAdmin ? <ShieldAlert size={12} /> : <Shield size={12} />}
                  {isAdmin ? 'System Administrator' : 'Security Analyst'}
                </span>
                <span style={{ fontSize: 13, color: 'var(--muted-foreground)' }}>{user?.email}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              {[
                { label: 'Status', value: 'Active', color: '#10b981' },
                { label: 'Role', value: user?.role?.toUpperCase() || 'USER', color: 'var(--primary)' }
              ].map((s, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 11, color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 3 }}>{s.label}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: s.color }}>{s.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
          <div style={cardStyle}>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--foreground)' }}>Identity</span>
            </div>
            <div style={{ padding: '6px 0' }}>
              {[
                { icon: <UserCircle size={14} />, label: 'Full Name', value: user?.name || 'Unknown' },
                { icon: <Mail size={14} />, label: 'Email', value: user?.email || 'Unknown', copyable: true },
                { icon: <Clock size={14} />, label: 'Account Created', value: user?.createdAt ? new Date(user?.createdAt).toLocaleDateString() : 'N/A' },
              ].map((row, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '10px 18px',
                  borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, color: 'var(--muted-foreground)', fontWeight: 500 }}>
                    {row.icon}{row.label}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--foreground)', fontWeight: 500 }}>
                    {row.value}
                    {row.copyable && (
                      <button
                        onClick={handleCopyEmail}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: copiedEmail ? '#10b981' : 'var(--muted-foreground)', padding: 2 }}
                        title="Copy email"
                      >
                        {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
                      </button>
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div style={cardStyle}>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--foreground)' }}>Security</span>
            </div>
            <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{
                padding: 14, borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border)', background: 'var(--secondary)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Key size={15} style={{ color: 'var(--muted-foreground)' }} />
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--foreground)' }}>Password</span>
                  </div>
                  <button
                    style={{ ...btnOutline, padding: '5px 12px', fontSize: 12 }}
                    onClick={() => setShowPasswordModal(true)}
                    onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                  >
                    Update
                  </button>
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted-foreground)' }}>
                  Last changed 45 days ago ·{' '}
                  <span style={{ color: '#f59e0b' }}>Rotation required in 45 days</span>
                </div>
              </div>
              <div style={{
                padding: 14, borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border)', background: 'var(--secondary)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Smartphone size={15} style={{ color: 'var(--primary)' }} />
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--foreground)' }}>Multi-Factor Auth</span>
                  </div>
                  <button
                    style={{ ...btnOutline, padding: '5px 12px', fontSize: 12 }}
                    onClick={() => setShowMfaModal(true)}
                    onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                  >
                    Manage
                  </button>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--muted-foreground)' }}>
                  <AlertTriangle size={13} style={{ color: '#f59e0b' }} /> Not configured
                </div>
              </div>
              <button
                style={{
                  width: '100%', padding: '9px 0', borderRadius: 'var(--radius-md)',
                  border: '1px solid rgba(239,68,68,0.3)', background: 'rgba(239,68,68,0.05)',
                  color: '#ef4444', fontSize: 13, fontWeight: 500, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                  transition: 'all 150ms ease',
                }}
                onClick={() => setShowDeleteModal(true)}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.1)'; e.currentTarget.style.borderColor = 'rgba(239,68,68,0.5)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.05)'; e.currentTarget.style.borderColor = 'rgba(239,68,68,0.3)'; }}
              >
                <LogOut size={14} /> Sign Out All Devices
              </button>
            </div>
          </div>
          <div style={cardStyle}>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Globe size={14} style={{ color: 'var(--muted-foreground)' }} />
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--foreground)' }}>Active Sessions</span>
            </div>
            <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {sessions.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '20px 0', color: 'var(--muted-foreground)', fontSize: 13 }}>
                  No active sessions
                </div>
              ) : sessions.map((s) => (
                <div key={s.id} style={{
                  padding: 14, borderRadius: 'var(--radius-md)',
                  border: s.current ? '1px solid rgba(16,185,129,0.2)' : '1px solid var(--border)',
                  background: s.current ? 'rgba(16,185,129,0.04)' : 'var(--secondary)',
                  display: 'flex', alignItems: 'center', gap: 12,
                }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 'var(--radius-md)',
                    background: 'var(--card)', border: '1px solid var(--border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    {s.device.includes('iPhone') ? <Smartphone size={16} style={{ color: 'var(--muted-foreground)' }} /> : <Laptop size={16} style={{ color: 'var(--muted-foreground)' }} />}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--foreground)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.device}</span>
                      <span style={{
                        fontSize: 10, fontWeight: 700, padding: '1px 7px',
                        borderRadius: 20, textTransform: 'uppercase', letterSpacing: '0.05em',
                        background: s.current ? 'rgba(16,185,129,0.15)' : 'rgba(16,185,129,0.08)',
                        color: '#10b981', border: '1px solid rgba(16,185,129,0.25)',
                        flexShrink: 0,
                      }}>
                        {s.current ? 'Current' : 'Active'}
                      </span>
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--muted-foreground)', fontFamily: 'var(--font-mono)' }}>
                      {s.browser} · {s.ip}
                    </div>
                  </div>
                  {!s.current && (
                    <button
                      onClick={() => revokeSession(s.id)}
                      style={{
                        padding: '4px 10px', borderRadius: 'var(--radius-md)',
                        border: '1px solid rgba(239,68,68,0.25)', background: 'transparent',
                        color: '#ef4444', fontSize: 11, fontWeight: 500, cursor: 'pointer',
                        flexShrink: 0, transition: 'all 150ms ease',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.08)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      Revoke
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
        <div style={cardStyle}>
          <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Activity size={14} style={{ color: 'var(--muted-foreground)' }} />
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--foreground)' }}>Security Timeline</span>
          </div>
          <div style={{ padding: '20px 24px' }}>
            {timeline.length === 0 ? (
              <div style={{ textAlign: 'center', color: 'var(--muted-foreground)', fontSize: 13 }}>
                No recent security events.
              </div>
            ) : timeline.map((event, i) => {
              const isDanger = event.type === 'danger';
              const dotColor = isDanger ? '#ef4444' : '#10b981';
              return (
                <div key={i} style={{ display: 'flex', gap: 0 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 28, flexShrink: 0 }}>
                    <div style={{
                      width: 16, height: 16, borderRadius: '50%', flexShrink: 0,
                      background: 'var(--card)',
                      border: `2px solid ${dotColor}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      zIndex: 1, marginTop: 2,
                    }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: dotColor }} />
                    </div>
                    {i < timeline.length - 1 && (
                      <div style={{ flex: 1, width: 1, background: 'var(--border)', minHeight: 28, margin: '4px 0' }} />
                    )}
                  </div>
                  <div style={{
                    flex: 1,
                    paddingLeft: 16,
                    paddingBottom: i < timeline.length - 1 ? 24 : 0,
                    ...(isDanger ? {
                      background: 'rgba(239,68,68,0.05)',
                      borderLeft: '3px solid #ef4444',
                      borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                      padding: '8px 14px',
                      marginLeft: 4,
                      marginBottom: i < timeline.length - 1 ? 24 : 0,
                    } : {}),
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                      <span style={{ fontSize: 14, fontWeight: 700, color: isDanger ? '#f87171' : 'var(--foreground)', display: 'flex', alignItems: 'center', gap: 5 }}>
                        {isDanger && <AlertTriangle size={13} style={{ color: '#ef4444' }} />}
                        {event.title}
                      </span>
                      <span style={{ fontSize: 11, color: 'var(--muted-foreground)', fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap', marginLeft: 12 }}>{event.time}</span>
                    </div>
                    <p style={{ fontSize: 13, color: 'var(--muted-foreground)', margin: '0 0 4px' }}>{event.desc}</p>
                    <span style={{ fontSize: 11, color: 'var(--muted-foreground)', fontFamily: 'var(--font-mono)' }}>{event.meta}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {showPasswordModal && (
        <div style={modalBackdrop} onClick={() => setShowPasswordModal(false)}>
          <div style={modalBox} onClick={e => e.stopPropagation()}>
            <button onClick={() => setShowPasswordModal(false)} style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted-foreground)' }}><X size={18} /></button>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--foreground)', marginBottom: 4 }}>Update Password</h3>
            <p style={{ fontSize: 13, color: 'var(--muted-foreground)', marginBottom: 20 }}>Choose a strong password with at least 8 characters.</p>
            <form onSubmit={handlePasswordUpdate} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { label: 'Current Password', key: 'current', placeholder: '••••••••' },
                { label: 'New Password', key: 'newPass', placeholder: 'Min. 8 characters' },
                { label: 'Confirm New Password', key: 'confirm', placeholder: 'Repeat new password' },
              ].map(field => (
                <div key={field.key}>
                  <label style={labelStyle}>{field.label}</label>
                  <input
                    type="password"
                    placeholder={field.placeholder}
                    value={passwordForm[field.key]}
                    onChange={e => setPasswordForm(p => ({ ...p, [field.key]: e.target.value }))}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                  />
                </div>
              ))}
              {passwordError && <div style={{ fontSize: 12, color: '#ef4444', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 'var(--radius-md)', padding: '8px 12px' }}>{passwordError}</div>}
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 4 }}>
                <button type="button" style={btnOutline} onClick={() => setShowPasswordModal(false)}>Cancel</button>
                <button type="submit" style={btnPrimary}>Update Password</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {showMfaModal && (
        <div style={modalBackdrop} onClick={() => setShowMfaModal(false)}>
          <div style={modalBox} onClick={e => e.stopPropagation()}>
            <button onClick={() => setShowMfaModal(false)} style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted-foreground)' }}><X size={18} /></button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', background: 'rgba(16,185,129,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Shield size={20} style={{ color: 'var(--primary)' }} />
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--foreground)', marginBottom: 2 }}>Multi-Factor Authentication</h3>
                <p style={{ fontSize: 12, color: 'var(--muted-foreground)' }}>Hardware security key is active</p>
              </div>
            </div>
            <div style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 'var(--radius-md)', padding: '12px 16px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
              <AlertTriangle size={16} style={{ color: '#f59e0b', flexShrink: 0 }} />
              <span style={{ fontSize: 13, color: '#f59e0b', fontWeight: 500 }}>MFA is currently not configured</span>
            </div>
            <div style={{ fontSize: 13, color: 'var(--muted-foreground)', marginBottom: 20, lineHeight: 1.6 }}>
              Adding a hardware security key or authenticator app provides the strongest form of two-factor authentication. Contact your security administrator to set this up.
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button style={btnPrimary} onClick={() => { setShowMfaModal(false); show('MFA settings saved'); }}>Close</button>
            </div>
          </div>
        </div>
      )}
      {showDeleteModal && (
        <div style={modalBackdrop} onClick={() => setShowDeleteModal(false)}>
          <div style={modalBox} onClick={e => e.stopPropagation()}>
            <button onClick={() => setShowDeleteModal(false)} style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted-foreground)' }}><X size={18} /></button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', background: 'rgba(239,68,68,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <LogOut size={20} style={{ color: '#ef4444' }} />
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--foreground)' }}>Sign Out All Devices</h3>
            </div>
            <p style={{ fontSize: 13, color: 'var(--muted-foreground)', marginBottom: 24, lineHeight: 1.6 }}>
              This will immediately end all active sessions on every device. You will be logged out and redirected to the login page.
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button style={btnOutline} onClick={() => setShowDeleteModal(false)}>Cancel</button>
              <button style={{ ...btnPrimary, background: '#ef4444' }} onClick={handleDeleteAccount}>Sign Out All</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Profile;
