import React from 'react';
import defaultItemImg from '../assets/default_item.jpg';
import {
  MdWarehouse,
  MdPerson,
  MdEdit,
  MdLocalShipping,
  MdClose,
  MdDelete,
  MdSave,
} from 'react-icons/md';
import { API_BASE_URL } from '../services/api';

function getStatusPillClass(status) {
  const normalized = (status || '').toLowerCase();
  if (normalized === 'delivered' || normalized === 'available') return 'is-success';
  if (normalized === 'pending' || normalized === 'cancelled') return 'is-danger';
  return 'is-warning';
}

export default function DetailModal({
  isOpen,
  onClose,
  selectedItem,
  currentView,
  isDark,
  getStatusClass,
  isEditingDriver,
  setIsEditingDriver,
  editedDriver,
  setEditedDriver,
  handleUpdateDriver,
  handleStatusUpdate,
  handleDeleteClick,
}) {
  if (!isOpen || !selectedItem) return null;

  const recordNumber = (
    currentView === 'warehouses'
      ? selectedItem.id
      : selectedItem.warehouse_id || selectedItem.id
  )
    .toString()
    .padStart(2, '0');

  const title =
    currentView === 'shipments' ? selectedItem.item_name : selectedItem.name;

  const HeaderIcon =
    currentView === 'warehouses'
      ? MdWarehouse
      : currentView === 'drivers'
      ? MdPerson
      : MdLocalShipping;

  const viewLabel =
    currentView === 'warehouses'
      ? 'Warehouse Hub'
      : currentView === 'drivers'
      ? 'Fleet Driver'
      : 'Shipment Record';

  const statusOptions = [
    { value: 'Pending', tone: 'danger' },
    { value: 'In Transit', tone: 'warning' },
    { value: 'Delivered', tone: 'success' },
  ];

  return (
    <div className="saas-modal-overlay" onClick={onClose}>
      <div
        className="saas-dialog wide-modal"
        onClick={(e) => e.stopPropagation()}
        style={{ width: 'min(520px, calc(100vw - 24px))' }}
      >
        {/* Header */}
        <div className="saas-dialog-header">
          <div className="saas-panel-title-group" style={{ minWidth: 0 }}>
            <div className="saas-panel-icon">
              <HeaderIcon size={20} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div className="saas-detail-kicker">
                {viewLabel} · #00{recordNumber}
              </div>
              <h2 className="saas-dialog-title" style={{ wordBreak: 'break-word' }}>
                {title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            className="saas-icon-btn"
            onClick={onClose}
            aria-label="Close modal"
            title="Close"
          >
            <MdClose size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="saas-dialog-body">
          {/* Warehouse Details */}
          {currentView === 'warehouses' && (
            <div className="saas-detail-list">
              <div className="saas-detail-row">
                <span className="saas-detail-label">Hub Name</span>
                <span className="saas-detail-value">{selectedItem.name || '—'}</span>
              </div>
              <div className="saas-detail-row">
                <span className="saas-detail-label">Location</span>
                <span className="saas-detail-value">{selectedItem.location || '—'}</span>
              </div>
              <div className="saas-detail-row">
                <span className="saas-detail-label">Record ID</span>
                <span className="saas-detail-value">#00{recordNumber}</span>
              </div>
            </div>
          )}

          {/* Driver Details */}
          {currentView === 'drivers' && (
            <>
              {!isEditingDriver ? (
                <div className="saas-detail-list">
                  <div className="saas-detail-row">
                    <span className="saas-detail-label">Status</span>
                    <span className={`saas-pill ${getStatusPillClass(selectedItem.status)}`}>
                      {selectedItem.status || 'Available'}
                    </span>
                  </div>
                  <div className="saas-detail-row">
                    <span className="saas-detail-label">Vehicle Type</span>
                    <span
                      className={`saas-detail-value ${
                        !selectedItem.vehicle_type ? 'is-missing' : ''
                      }`}
                    >
                      {selectedItem.vehicle_type || 'Pending Verification'}
                    </span>
                  </div>
                  <div className="saas-detail-row">
                    <span className="saas-detail-label">Contact Number</span>
                    <span
                      className={`saas-detail-value ${
                        !selectedItem.contact_no ? 'is-missing' : ''
                      }`}
                    >
                      {selectedItem.contact_no || 'Pending Verification'}
                    </span>
                  </div>
                  <div className="saas-detail-row">
                    <span className="saas-detail-label">License Number</span>
                    <span
                      className={`saas-detail-value ${
                        !selectedItem.license_number ? 'is-missing' : ''
                      }`}
                    >
                      {selectedItem.license_number || 'Pending Verification'}
                    </span>
                  </div>
                  <div className="saas-detail-row">
                    <span className="saas-detail-label">License Expiry</span>
                    <span
                      className={`saas-detail-value ${
                        !selectedItem.license_expiry ? 'is-missing' : ''
                      }`}
                    >
                      {selectedItem.license_expiry || 'Pending Verification'}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="saas-edit-form">
                  <div className="auth-field">
                    <label className="auth-label" htmlFor="edit-vehicle-type">
                      Vehicle Type
                    </label>
                    <input
                      id="edit-vehicle-type"
                      className="auth-input"
                      type="text"
                      value={editedDriver.vehicle_type}
                      onChange={(e) =>
                        setEditedDriver({ ...editedDriver, vehicle_type: e.target.value })
                      }
                      placeholder="Enter vehicle type"
                      list="vehicle-types-edit"
                    />
                    <datalist id="vehicle-types-edit">
                      <option value="Motorcycle / Scooter" />
                      <option value="Sedan / Courier Car" />
                      <option value="Pickup Truck" />
                      <option value="Cargo Van" />
                      <option value="Step Van" />
                      <option value="Box Truck" />
                      <option value="Flatbed Truck" />
                      <option value="Refrigerated Truck" />
                      <option value="Semi-Truck (Tractor-Trailer)" />
                      <option value="Tanker Truck" />
                    </datalist>
                  </div>

                  <div className="auth-field">
                    <label className="auth-label" htmlFor="edit-contact-no">
                      Contact Number
                    </label>
                    <input
                      id="edit-contact-no"
                      className="auth-input"
                      type="text"
                      value={editedDriver.contact_no}
                      onChange={(e) => {
                        const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 11);
                        setEditedDriver({ ...editedDriver, contact_no: value });
                      }}
                      placeholder="Enter contact number (11 digits)"
                      maxLength="11"
                    />
                  </div>

                  <div className="auth-field" style={{ marginBottom: 0 }}>
                    <label className="auth-label" htmlFor="edit-license-expiry">
                      License Expiry
                    </label>
                    <input
                      id="edit-license-expiry"
                      className="auth-input"
                      type="date"
                      value={editedDriver.license_expiry}
                      onChange={(e) =>
                        setEditedDriver({ ...editedDriver, license_expiry: e.target.value })
                      }
                    />
                  </div>
                </div>
              )}
            </>
          )}

          {/* Shipment Details */}
          {currentView === 'shipments' && (
            <>
              {selectedItem.item_image && (
                <div className="saas-shipment-preview">
                  <img
                    src={
                      selectedItem.item_image && selectedItem.item_image !== 'default_item.jpg'
                        ? `${API_BASE_URL}/uploads/${selectedItem.item_image}`
                        : defaultItemImg
                    }
                    alt={selectedItem.item_name}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = defaultItemImg;
                    }}
                  />
                  <span
                    className={`saas-pill saas-shipment-preview-badge ${getStatusPillClass(
                      selectedItem.status
                    )}`}
                  >
                    {selectedItem.status}
                  </span>
                </div>
              )}

              <div className="saas-detail-list">
                <div className="saas-detail-row">
                  <span className="saas-detail-label">Status</span>
                  <span className={`saas-pill ${getStatusPillClass(selectedItem.status)}`}>
                    {selectedItem.status}
                  </span>
                </div>
                <div className="saas-detail-row">
                  <span className="saas-detail-label">Quantity</span>
                  <span className="saas-detail-value">{selectedItem.quantity || 'N/A'}</span>
                </div>
                <div className="saas-detail-row">
                  <span className="saas-detail-label">Shipment Date</span>
                  <span className="saas-detail-value">{selectedItem.shipment_date || 'N/A'}</span>
                </div>
                <div className="saas-detail-row">
                  <span className="saas-detail-label">Target Date</span>
                  <span className="saas-detail-value">
                    {selectedItem.target_date || 'Not Set'}
                  </span>
                </div>
                <div className="saas-detail-row">
                  <span className="saas-detail-label">Warehouse</span>
                  <span className="saas-detail-value">
                    {selectedItem.warehouse_name || 'Unassigned'}
                  </span>
                </div>
                <div className="saas-detail-row">
                  <span className="saas-detail-label">Driver</span>
                  <span className="saas-detail-value">
                    {selectedItem.driver_name || 'Unassigned'}
                  </span>
                </div>
              </div>

              <div className="saas-status-section">
                <span className="saas-detail-kicker" style={{ marginBottom: 8 }}>
                  Quick Status Update
                </span>
                <div className="saas-status-segment">
                  {statusOptions.map(({ value, tone }) => {
                    const isActive = selectedItem.status === value;
                    return (
                      <button
                        key={value}
                        type="button"
                        onClick={() => handleStatusUpdate(value)}
                        className={`saas-status-btn is-${tone} ${isActive ? 'active' : ''}`}
                      >
                        {value}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="saas-dialog-footer">
          {currentView === 'warehouses' && (
            <>
              <button type="button" className="saas-btn-ghost" onClick={onClose}>
                Close
              </button>
              <button
                type="button"
                className="saas-btn-danger"
                onClick={handleDeleteClick}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
              >
                <MdDelete size={16} />
                <span>Delete record</span>
              </button>
            </>
          )}

          {currentView === 'drivers' && !isEditingDriver && (
            <>
              <button type="button" className="saas-btn-ghost" onClick={onClose}>
                Close
              </button>
              <button
                type="button"
                className="saas-btn-primary"
                onClick={() => {
                  setIsEditingDriver(true);
                  setEditedDriver({
                    contact_no: selectedItem.contact_no || '',
                    vehicle_type: selectedItem.vehicle_type || '',
                    license_expiry: selectedItem.license_expiry || '',
                  });
                }}
              >
                <MdEdit size={16} />
                <span>Edit driver info</span>
              </button>
            </>
          )}

          {currentView === 'drivers' && isEditingDriver && (
            <>
              <button
                type="button"
                className="saas-btn-ghost"
                onClick={() => {
                  setIsEditingDriver(false);
                  setEditedDriver({ contact_no: '', vehicle_type: '', license_expiry: '' });
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                className="saas-btn-primary"
                onClick={handleUpdateDriver}
              >
                <MdSave size={16} />
                <span>Save changes</span>
              </button>
            </>
          )}

          {currentView === 'shipments' && (
            <button type="button" className="saas-btn-ghost" onClick={onClose}>
              Close
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
