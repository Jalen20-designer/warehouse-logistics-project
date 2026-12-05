import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MdDashboard,
  MdWarehouse,
  MdLocalShipping,
  MdPerson,
  MdList,
  MdGroup,
  MdLogout,
  MdAdminPanelSettings,
} from 'react-icons/md';
import logo from '../assets/logo.png';
import { API_BASE_URL } from '../services/api';

export default function Sidebar({
  currentView,
  loadViewData,
  setCurrentView,
  isSidebarOpen,
  setIsSidebarOpen,
  user,
  setIsProfileModalOpen,
}) {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { key: 'dashboard', label: 'Dashboard', icon: MdDashboard, onClick: () => loadViewData('dashboard') },
    { key: 'warehouses', label: 'Warehouses', icon: MdWarehouse, onClick: () => loadViewData('warehouses') },
    { key: 'shipments', label: 'Shipments', icon: MdLocalShipping, onClick: () => loadViewData('shipments') },
    { key: 'drivers', label: 'Drivers', icon: MdPerson, onClick: () => loadViewData('drivers') },
    { key: 'backlog', label: 'Backlog', icon: MdList, onClick: () => loadViewData('backlog') },
    { key: 'about', label: 'About Us', icon: MdGroup, onClick: () => setCurrentView('about') },
  ];

  return (
    <aside className={`wms-sidebar${isSidebarOpen ? ' mobile-open' : ' closed'}`}>
      <div className="saas-sidebar-brand" onClick={() => loadViewData('dashboard')}>
        <img src={logo} alt="Warehouse LMS" className="saas-sidebar-logo" />
        <div className="saas-sidebar-brand-text">
          <span className="saas-sidebar-title">Warehouse LMS</span>
          <span className="saas-sidebar-tag">Operations</span>
        </div>
      </div>

      <nav className="wms-sidebar-nav">
        <div className="saas-nav-section-label">Workspace</div>
        {navItems.map(({ key, label, icon: Icon, onClick }) => (
          <button
            key={key}
            type="button"
            className={`wms-nav-item ${currentView === key ? 'active' : ''}`}
            onClick={onClick}
          >
            <Icon className="wms-nav-icon" />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="saas-sidebar-footer">
        <button
          type="button"
          className="saas-profile-tile"
          onClick={() => navigate('/profile')}
          title="Open profile settings"
        >
          <div className="saas-avatar">
            {user?.avatar ? (
              <img
                src={`${API_BASE_URL}/uploads/profiles/${user.avatar}`}
                alt="Profile"
              />
            ) : user?.username ? (
              <span>{user.username.charAt(0).toUpperCase()}</span>
            ) : (
              <MdAdminPanelSettings size={18} />
            )}
          </div>
          <div className="saas-profile-meta">
            <span className="saas-profile-name">{user?.username || 'Manager'}</span>
            <span className="saas-profile-role">Manager Account</span>
          </div>
        </button>

        <button
          type="button"
          className="saas-logout-btn"
          onClick={() => setShowLogoutModal(true)}
          title="Sign out"
        >
          <MdLogout size={18} />
        </button>
      </div>

      {showLogoutModal && (
        <div className="wms-logout-modal-overlay" onClick={() => setShowLogoutModal(false)}>
          <div className="wms-logout-modal" onClick={(e) => e.stopPropagation()}>
            <div className="wms-logout-modal-header">Sign out</div>
            <div className="wms-logout-modal-body">
              Are you sure you want to sign out of your manager session?
            </div>
            <div className="wms-logout-modal-actions">
              <button
                type="button"
                className="saas-btn-ghost"
                onClick={() => setShowLogoutModal(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="saas-btn-danger"
                onClick={() => {
                  localStorage.clear();
                  navigate('/');
                }}
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
