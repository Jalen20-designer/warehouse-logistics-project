import React from 'react';
import { MdWarehouse, MdLocationOn } from 'react-icons/md';

export default function WarehouseView({
  filteredDataList,
  setSelectedItem,
  setIsDetailModalOpen,
}) {
  if (filteredDataList.length === 0) {
    return <div className="saas-empty-state">No warehouse hubs found.</div>;
  }

  return (
    <>
      {filteredDataList.map((item, index) => (
        <article key={item.id || index} className="saas-entity-card">
          <div className="saas-card-body">
            <div className="saas-card-head">
              <div className="saas-card-title-wrap">
                <span className="saas-detail-kicker">
                  #00{item.id.toString().padStart(2, '0')}
                </span>
                <h3 className="saas-card-title">{item.name}</h3>
              </div>
              <span className="saas-card-icon">
                <MdWarehouse size={18} />
              </span>
            </div>

            <div className="saas-card-meta-row">
              <MdLocationOn size={15} />
              <span className="saas-card-truncate">{item.location || 'No location set'}</span>
            </div>
          </div>

          <div className="saas-card-footer">
            <span className="saas-card-footer-info">
              {item.warehouse_name || 'Authorized Hub'}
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
