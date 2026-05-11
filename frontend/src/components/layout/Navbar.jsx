/**
 * @module components/Navbar
 * @description Top navigation bar with search functionality, notification bell, and user avatar dropdown. Responsive with mobile hamburger menu.
 */
import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Sun, Moon, Bell, User, Settings, LogOut, ChevronDown, Menu, PanelLeftClose, PanelLeftOpen, Command } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../redux/store.js';
import { toggleDarkMode, selectIsDarkMode } from '../../redux/slices/uiSlice.js';
import { logout, selectUser } from '../../redux/slices/authSlice.js';
import NotificationCenter from '../ui/NotificationCenter.jsx';

// Main navigation bar — handles search, notifications, and mobile toggle
const Navbar = ({ setIsMobileMenuOpen, isDesktopCollapsed, setIsDesktopCollapsed }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const isDark = useAppSelector(selectIsDarkMode);
  const user = useAppSelector(selectUser);
  const [searchFocused, setSearchFocused] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const initial = (user?.name || 'U')[0].toUpperCase();

  useEffect(() => {
    const h = (e) => { if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  useEffect(() => {
    const h = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('global-search')?.focus();
      }
    };
    document.addEventListener('keydown', h);
    return () => document.removeEventListener('keydown', h);
  }, []);

  const handleLogout = () => { dispatch(logout()); navigate('/login'); setDropdownOpen(false); };

  const getPageTitle = () => {
    const p = location.pathname;
    if (p.startsWith('/admin/dashboard')) return 'Overview';
    if (p.startsWith('/admin/vulnerabilities')) return 'Manage CVEs';
    if (p.startsWith('/admin/users')) return 'Users';
    if (p.startsWith('/vulnerabilities/')) return 'CVE Detail';
    if (p.startsWith('/vulnerabilities')) return 'Vulnerabilities';
    if (p.startsWith('/search')) return 'Search';
    if (p.startsWith('/profile')) return 'Profile';
    return 'Dashboard';
  };

  const DropItem = ({ icon, label, onClick, danger = false }) => (
    <button
      onClick={onClick}
      className={`navbar-dropdown-item ${danger ? 'navbar-dropdown-item--danger' : ''}`}
    >
      {icon}{label}
    </button>
  );

  return (
    <header role="banner" className="layout-navbar">
      <div className={`layout-navbar-spacer ${isDesktopCollapsed ? 'collapsed' : ''}`} />      {}
      <button
        className="!flex lg:!hidden icon-btn"
        onClick={() => setIsMobileMenuOpen(p => !p)}
          {/* Accessible navigation with ARIA labels for screen readers */}
aria-label="Toggle mobile navigation"
      >
        <Menu size={18} />
      </button>
      <button
        className="!hidden lg:!flex icon-btn"
        onClick={() => setIsDesktopCollapsed(p => !p)}
        aria-label="Toggle sidebar"
      >
        {isDesktopCollapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
      </button>
      <div className="hidden sm:flex navbar-breadcrumb">
        <span className="navbar-breadcrumb-sep">/</span>
        <span className="navbar-breadcrumb-title">{getPageTitle()}</span>
      </div>
      <div className="navbar-search-wrap">
        <div className="navbar-search-inner">
          <Search size={14} className={`navbar-search-icon ${searchFocused ? 'navbar-search-icon--focused' : ''}`} />
          <input
            id="global-search"
            type="text"
            placeholder="Search CVEs..."
            aria-label="Search vulnerabilities"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className={`navbar-search-input ${searchFocused ? 'navbar-search-input--focused' : ''}`}
          />
          {!searchFocused && (
            <span className="navbar-search-kbd">
              <Command size={10} />K
            </span>
          )}
        </div>
      </div>
      <div className="navbar-actions">
        <button onClick={() => dispatch(toggleDarkMode())} className="icon-btn" aria-label={isDark ? 'Light mode' : 'Dark mode'}>
          {isDark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <NotificationCenter />

        <div className="hidden sm:block navbar-divider" />
        <div ref={dropdownRef} style={{ position: 'relative' }}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            aria-expanded={dropdownOpen}
            aria-label="User menu"
            className={`navbar-user-btn ${dropdownOpen ? 'navbar-user-btn--open' : ''}`}
          >
            <div className="navbar-user-avatar">
              {initial}
            </div>
            <ChevronDown
              size={12}
              className={`hidden sm:block navbar-user-chevron ${dropdownOpen ? 'navbar-user-chevron--open' : ''}`}
            />
          </button>

          {dropdownOpen && (
            <div className="animate-slide-down navbar-dropdown">
              <div className="navbar-dropdown-header">
                <div className="navbar-dropdown-name">{user?.name || 'User'}</div>
                <div className="navbar-dropdown-email">{user?.email || 'user@example.com'}</div>
              </div>
              <div className="navbar-dropdown-divider" />
              <DropItem icon={<User size={14} />} label="Profile" onClick={() => { navigate('/profile'); setDropdownOpen(false); }} />
              <DropItem icon={<Settings size={14} />} label="Settings" onClick={() => setDropdownOpen(false)} />
              <div className="navbar-dropdown-divider" />
              <DropItem icon={<LogOut size={14} />} label="Sign out" onClick={handleLogout} danger />
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
