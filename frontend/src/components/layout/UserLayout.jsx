/**
 * @module components/UserLayout
 * @description User-facing layout wrapper. Renders Navbar, collapsible Sidebar, and main content area with responsive breakpoints.
 */
import { useState, useEffect, memo } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import Navbar from './Navbar.jsx';
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts.js';
import ShortcutsModal from '../ui/ShortcutsModal.jsx';

const UserLayout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);

  useKeyboardShortcuts({
    onOpenShortcuts: () => setIsShortcutsOpen(true),
    onCloseModal: () => setIsShortcutsOpen(false),
  });

  
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
      <Sidebar
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        isDesktopCollapsed={isDesktopCollapsed}
      />
      <Navbar
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        isDesktopCollapsed={isDesktopCollapsed}
        setIsDesktopCollapsed={setIsDesktopCollapsed}
      />

      {isMobileMenuOpen && (
        <div
            {/* Responsive grid: sidebar collapses on mobile, main content adapts */}
className="lg:hidden fixed inset-0 z-40 bg-background/80 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <main className={`layout-content ${isDesktopCollapsed ? 'sidebar-collapsed' : ''}`}>
        <Outlet />
      </main>

      <button
        onClick={() => setIsShortcutsOpen(true)}
        title="Keyboard Shortcuts"
        style={{
          position: 'fixed', bottom: 24, right: 24, zIndex: 40,
          width: 40, height: 40, borderRadius: '50%',
          background: 'var(--primary)', color: 'white',
          border: 'none', cursor: 'pointer', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(16, 185, 129, 0.4)',
          fontSize: 18, fontWeight: 'bold'
        }}
      >
        ?
      </button>

      <ShortcutsModal isOpen={isShortcutsOpen} onClose={() => setIsShortcutsOpen(false)} />
    </div>
  );
};

export default memo(UserLayout);
