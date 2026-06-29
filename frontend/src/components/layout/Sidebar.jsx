import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, ShieldAlert, Search, User, BarChart2, Database, Users,
  LogOut, X, Settings, Calculator, BarChart3, GitCompare
} from 'lucide-react';
import Logo from '../brand/Logo';
import { useAppDispatch, useAppSelector } from '../../redux/store.js';
import { logout, selectUser } from '../../redux/slices/authSlice.js';
import { selectVulnTotal } from '../../redux/slices/vulnerabilitySlice.js';

const Sidebar = ({ isMobileMenuOpen, setIsMobileMenuOpen, isDesktopCollapsed }) => {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const user = useAppSelector(selectUser);
  const vulnTotal = useAppSelector(selectVulnTotal);
  const isAdmin = user?.role === 'admin';

  
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname, setIsMobileMenuOpen]);

  const handleLogout = () => {
    dispatch(logout());
  };

  const isActive = (path) => location.pathname === path;
  const sidebarWidth = isDesktopCollapsed ? 72 : 240;
  const showLabels = !isDesktopCollapsed || isMobileMenuOpen;

  const menuGroups = [
    {
      role: 'all',
      sectionLabel: 'MAIN',
      items: [
        { icon: LayoutDashboard, label: 'Dashboard', to: '/dashboard' },
        { icon: ShieldAlert, label: 'Vulnerabilities', to: '/vulnerabilities', badge: vulnTotal || null },
        { icon: BarChart3, label: 'Analytics', to: '/analytics' },
        { icon: Search, label: 'Global Search', to: '/search' },
      ]
    },
    {
      role: 'all',
      sectionLabel: 'TOOLS',
      items: [
        { icon: Calculator, label: 'CVSS Calculator', to: '/cvss-calculator' },
        { icon: GitCompare, label: 'Compare CVEs', to: '/compare' },
      ]
    },
    {
      role: 'admin',
      sectionLabel: 'ADMIN',
      items: [
        { icon: BarChart2, label: 'Platform Status', to: '/admin/dashboard' },
        { icon: Database, label: 'CVE Overrides', to: '/admin/vulnerabilities' },
        { icon: Users, label: 'Access Control', to: '/admin/users' },
      ]
    },
    {
      role: 'all',
      sectionLabel: 'ACCOUNT',
      items: [
        { icon: User, label: 'My Profile', to: '/profile' },
        { icon: Settings, label: 'Settings', to: '/settings' },
      ]
    }
  ];

  return (
    <>
      <aside
        className={`fixed top-0 left-0 z-50 h-screen bg-[var(--surface)] border-r border-[var(--border)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        style={{ width: isMobileMenuOpen ? 240 : sidebarWidth }}
      >
        <div
          className="h-14 flex items-center border-b border-[var(--border)] shrink-0"
          style={{
            justifyContent: showLabels ? 'space-between' : 'center',
            padding: showLabels ? '0 16px' : '0 12px',
          }}
        >
          <Link
            to="/"
            className="flex items-center overflow-hidden group"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: showLabels ? 'flex-start' : 'center',
              padding: showLabels ? '0' : '7px 12px',
              borderRadius: showLabels ? 0 : 8,
              textDecoration: 'none',
              width: showLabels ? 'auto' : '100%',
            }}
          >
            <Logo size={showLabels ? 28 : 24} showWordmark={showLabels} />
          </Link>
          <button
            className="lg:hidden text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X size={18} />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto py-2 px-3 flex flex-col gap-0.5 custom-scrollbar">
          {menuGroups.map((group, i) => {
            if (group.role === 'admin' && !isAdmin) return null;

            return (
              <div key={i} className="flex flex-col">
                {showLabels && (
                  <div style={{
                    fontSize: 9,
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                    color: '#334155',
                    textTransform: 'uppercase',
                    padding: '14px 16px 6px',
                    userSelect: 'none',
                  }}>
                    {group.sectionLabel}
                  </div>
                )}
                {!showLabels && i > 0 && (
                  <div style={{ margin: '6px 8px', height: 1, background: 'rgba(255,255,255,0.06)' }} />
                )}

                {group.items.map((item) => {
                  const active = isActive(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      style={{
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '7px 12px',
                        borderRadius: 8,
                        transition: 'all 0.15s ease',
                        textDecoration: 'none',
                        background: active ? 'rgba(16,185,129,0.08)' : 'transparent',
                        overflow: 'hidden',
                      }}
                      onMouseEnter={e => {
                        if (!active) {
                          e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                          const iconWrap = e.currentTarget.querySelector('[data-icon-wrap]');
                          if (iconWrap) iconWrap.style.background = 'rgba(255,255,255,0.07)';
                        }
                      }}
                      onMouseLeave={e => {
                        if (!active) {
                          e.currentTarget.style.background = 'transparent';
                          const iconWrap = e.currentTarget.querySelector('[data-icon-wrap]');
                          if (iconWrap) iconWrap.style.background = 'rgba(255,255,255,0.04)';
                        }
                      }}
                    >
                      {active && (
                        <div style={{
                          position: 'absolute',
                          left: 0,
                          top: '50%',
                          transform: 'translateY(-50%)',
                          width: 3,
                          height: 20,
                          background: '#10b981',
                          borderRadius: '0 3px 3px 0',
                        }} />
                      )}
                      <div
                        data-icon-wrap
                        style={{
                          width: 30, height: 30,
                          borderRadius: 7,
                          background: active ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.04)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          flexShrink: 0,
                          transition: 'background 0.15s ease',
                        }}
                      >
                        <item.icon
                          size={16}
                          strokeWidth={active ? 2.5 : 1.8}
                          style={{
                            color: active ? '#10b981' : 'var(--muted-foreground)',
                            transition: 'color 0.15s ease',
                          }}
                        />
                      </div>

                      {showLabels && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
                          <span style={{
                            fontSize: 13.5,
                            letterSpacing: '-0.01em',
                            whiteSpace: 'nowrap',
                            transition: 'color 0.15s ease',
                            color: active ? '#10b981' : 'var(--muted-foreground)',
                            fontWeight: active ? 600 : 450,
                          }}>
                            {item.label}
                          </span>
                          {item.badge != null && (
                            <span style={{
                              background: 'rgba(239,68,68,0.15)',
                              color: '#f87171',
                              fontSize: 9,
                              fontWeight: 700,
                              padding: '2px 6px',
                              borderRadius: 10,
                              border: '1px solid rgba(239,68,68,0.2)',
                              lineHeight: 1.2,
                              marginLeft: 'auto',
                            }}>
                              {item.badge > 999 ? '999+' : item.badge}
                            </span>
                          )}
                        </div>
                      )}
                    </Link>
                  );
                })}
              </div>
            );
          })}
        </nav>
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          flexShrink: 0,
          padding: '12px',
        }}>
          {showLabels ? (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px',
              borderRadius: 10,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.06)',
            }}>
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <div style={{
                  width: 32, height: 32,
                  borderRadius: 8,
                  background: 'var(--primary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 700,
                  color: 'white',
                }}>
                  {(user?.name || 'A')[0].toUpperCase()}
                </div>
                <div style={{
                  position: 'absolute',
                  bottom: -1,
                  right: -1,
                  width: 7, height: 7,
                  borderRadius: '50%',
                  background: '#10b981',
                  boxShadow: '0 0 0 2px rgba(16,185,129,0.2)',
                }} />
              </div>

              <div style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}>
                <div style={{
                  fontSize: 13, fontWeight: 600,
                  color: 'var(--foreground)',
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                }}>
                  {user?.name || 'Security Analyst'}
                </div>
                <div style={{
                  fontSize: 9,
                  fontFamily: 'var(--font-mono)',
                  color: '#10b981',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  letterSpacing: '0.06em',
                  marginTop: 1,
                }}>
                  {user?.role === 'admin' ? 'Administrator' : 'Analyst'}
                </div>
              </div>
              <button
                onClick={handleLogout}
                title="Sign Out"
                style={{
                  width: 24, height: 24, borderRadius: 6,
                  border: 'none',
                  background: 'rgba(255,255,255,0.05)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', flexShrink: 0,
                  color: 'var(--muted-foreground)',
                  transition: 'all 150ms ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = '#ef4444';
                  e.currentTarget.style.background = 'rgba(239,68,68,0.08)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'var(--muted-foreground)';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                }}
              >
                <LogOut size={13} />
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <div style={{ position: 'relative' }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: 'var(--primary)', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 13, fontWeight: 700, color: 'white',
                }}>
                  {(user?.name || 'A')[0].toUpperCase()}
                </div>
                <div style={{
                  position: 'absolute',
                  bottom: -1, right: -1,
                  width: 7, height: 7,
                  borderRadius: '50%',
                  background: '#10b981',
                  boxShadow: '0 0 0 2px rgba(16,185,129,0.2)',
                }} />
              </div>
              <button
                onClick={handleLogout}
                title="Sign Out"
                style={{
                  width: 24, height: 24, borderRadius: 6,
                  border: 'none',
                  background: 'rgba(255,255,255,0.05)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', color: 'var(--muted-foreground)',
                  transition: 'all 150ms ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = '#ef4444';
                  e.currentTarget.style.background = 'rgba(239,68,68,0.08)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'var(--muted-foreground)';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                }}
              >
                <LogOut size={13} />
              </button>
            </div>
          )}
        </div>
      </aside>
      <div
        className="hidden lg:block shrink-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ width: sidebarWidth }}
      />
    </>
  );
};

export default Sidebar;
\n\n// TODO: Implement core logic for Sidebar.jsx\n
