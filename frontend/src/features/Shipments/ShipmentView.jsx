import React from 'react';
import defaultItemImg from '../../assets/default_item.jpg';
import { MdLocalShipping, MdInventory2 } from 'react-icons/md';
import { API_BASE_URL } from '../../services/api';

function getStatusPillClass(status) {
  const s = (status || '').toLowerCase();
  if (s === 'delivered') return 'is-success';
  if (s === 'pending') return 'is-danger';
  return 'is-warning';
}

export default function ShipmentView({
  filteredDataList,
  setSelectedItem,
  setIsDetailModalOpen,
}) {
  if (filteredDataList.length === 0) {
    return <div className="saas-empty-state">No shipment records found.</div>;
  }

  return (
    <>
      {filteredDataList.map((item, index) => {
        const imageUrl =
          item.item_image && item.item_image !== 'default_item.jpg'
            ? `${API_BASE_URL}/uploads/${item.item_image}`
            : defaultItemImg;

        return (
          <article key={item.id || index} className="saas-entity-card">
            <div className="saas-card-media">
              <img
                src={imageUrl}
                alt={item.item_name}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = defaultItemImg;
                }}
              />
              <span
                className={`saas-pill saas-card-media-badge ${getStatusPillClass(
                  item.status
                )}`}
              >
                {item.status || 'In Transit'}
              </span>
            </div>

            <div className="saas-card-body">
              <div className="saas-card-head">
                <div className="saas-card-title-wrap">
                  <span className="saas-detail-kicker">
                    #00{(item.warehouse_id || item.id).toString().padStart(2, '0')}
                  </span>
                  <h3 className="saas-card-title">{item.item_name}</h3>
                </div>
                <span className="saas-card-icon">
                  <MdLocalShipping size={18} />
                </span>
              </div>

              <div className="saas-card-meta-row">
                <MdInventory2 size={15} />
                <span>Quantity:</span>
                <strong>{item.quantity || 'N/A'}</strong>
              </div>
            </div>

            <div className="saas-card-footer">
              <span className="saas-card-footer-info">
                Driver: <strong>{item.driver_name || 'Unassigned'}</strong>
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
        );
      })}
    </>
  );
}
