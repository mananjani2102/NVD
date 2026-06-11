/**
 * @module components/AdminLayout
 * @description Admin layout wrapper with elevated navigation privileges. Shows admin-specific sidebar links and management tools.
 */
import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import Sidebar from './Sidebar.jsx';
import Navbar from './Navbar.jsx';

const AdminLayout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);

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
            {/* Admin layout with elevated navigation — requires admin role */}
className="lg:hidden fixed inset-0 z-40 bg-background/80 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <main className={`layout-content ${isDesktopCollapsed ? 'sidebar-collapsed' : ''}`}>
        <div style={{
          height: 32,
          display: 'flex', alignItems: 'center',
          padding: '0 24px', gap: 8,
          background: 'var(--accent)',
          borderBottom: '1px solid var(--border)',
          margin: '-24px -24px 24px -24px',         }}>
          <ShieldCheck size={14} style={{ color: 'var(--primary)' }} />
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--primary)', fontFamily: 'var(--font-mono)', letterSpacing: '0.02em' }}>
            Admin environment
          </span>
        </div>
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
