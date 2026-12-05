import React from 'react';
import { MdPerson, MdPhone, MdCreditCard, MdLocalShipping } from 'react-icons/md';

export default function DriverView({
  filteredDataList,
  setSelectedItem,
  setIsDetailModalOpen,
}) {
  if (filteredDataList.length === 0) {
    return <div className="saas-empty-state">No drivers found.</div>;
  }

  return (
    <>
      {filteredDataList.map((item, index) => (
        <article key={item.id || index} className="saas-entity-card">
          <div className="saas-card-body">
            <div className="saas-card-head">
              <div className="saas-card-title-wrap">
                <span className="saas-detail-kicker">
                  #00{(item.warehouse_id || item.id).toString().padStart(2, '0')}
                </span>
                <h3 className="saas-card-title">{item.name}</h3>
              </div>
              <span className="saas-card-icon">
                <MdPerson size={18} />
              </span>
            </div>

            <div className="saas-card-meta-stack">
              <div className="saas-card-meta-row">
                <MdLocalShipping size={15} />
                {item.vehicle_type ? (
                  <strong>{item.vehicle_type}</strong>
                ) : (
                  <span className="is-missing">Pending verification</span>
                )}
              </div>
              <div className="saas-card-meta-row">
                <MdPhone size={15} />
                <span>Contact:</span>
                {item.contact_no ? (
                  <strong>{item.contact_no}</strong>
                ) : (
                  <span className="is-missing">Pending</span>
                )}
              </div>
              <div className="saas-card-meta-row">
                <MdCreditCard size={15} />
                <span>Expiry:</span>
                {item.license_expiry ? (
                  <strong>{item.license_expiry}</strong>
                ) : (
                  <span className="is-missing">Pending</span>
                )}
              </div>
            </div>
          </div>

          <div className="saas-card-footer">
            <span
              className={`saas-pill ${
                (item.status || '').toLowerCase() === 'available'
                  ? 'is-success'
                  : 'is-warning'
              }`}
            >
              {item.status || 'Available'}
            </span>
            <button
              type="button"
              className="saas-btn-primary saas-btn-sm"
              onClick={() => {
                setSelectedItem(item);
                setIsDetailModalOpen(true);
              }}
            >
              Details
            </button>
          </div>
        </article>
      ))}
    </>
  );
}
