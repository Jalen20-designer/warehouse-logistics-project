import React from 'react';
import {
  MdMenu,
  MdCalendarToday,
  MdLightMode,
  MdDarkMode,
  MdAdd,
} from 'react-icons/md';

export default function TopHeader({
  setIsSidebarOpen,
  toggleTheme,
  isDark,
  setIsQuickSetupOpen,
}) {
  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <header className="wms-top-header saas-top-header">
      <div className="saas-header-left">
        <button
          type="button"
          className="saas-icon-btn wms-hamburger"
          onClick={() => setIsSidebarOpen((v) => !v)}
          aria-label="Toggle navigation"
        >
          <MdMenu size={20} />
        </button>

        <div className="saas-date-pill">
          <MdCalendarToday size={15} />
          <span>{formattedDate}</span>
        </div>
      </div>

      <div className="saas-header-right">
        <button
          type="button"
          onClick={toggleTheme}
          className="saas-icon-btn"
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-label="Toggle theme"
        >
          {isDark ? <MdLightMode size={18} /> : <MdDarkMode size={18} />}
        </button>

        <button
          type="button"
          className="saas-btn-primary"
          onClick={() => setIsQuickSetupOpen(true)}
        >
          <MdAdd size={18} />
          <span>Quick Setup</span>
        </button>
      </div>
    </header>
  );
}
