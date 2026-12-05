import '../../pages/Home.css';
import React from 'react';
import {
  MdGroup,
  MdWarehouse,
  MdLocalShipping,
  MdPerson,
  MdList,
  MdDelete,
  MdChevronRight,
  MdExpandMore,
  MdHistory,
} from 'react-icons/md';

export default function DashboardHome({
  stats,
  loadViewData,
  activitiesList,
  loadingActivities,
  handleDeleteActivityClick,
  handleDeleteAllActivities,
  isActivityLogOpen,
  setIsActivityLogOpen,
  isUrgentBacklogOpen,
  setIsUrgentBacklogOpen,
  dashboardBacklogs,
  isDark,
  setIsProfileModalOpen,
}) {
  const kpiCards = [
    {
      label: 'Managers',
      value: stats.users,
      meta: 'Active access',
      icon: MdGroup,
      accent: true,
      onClick: () => setIsProfileModalOpen(true),
    },
    {
      label: 'Warehouses',
      value: stats.warehouses,
      meta: 'Authorized hubs',
      icon: MdWarehouse,
      onClick: () => loadViewData('warehouses'),
    },
    {
      label: 'Shipments',
      value: stats.shipments,
      meta: 'Live tracking',
      icon: MdLocalShipping,
      onClick: () => loadViewData('shipments'),
    },
    {
      label: 'Drivers',
      value: stats.drivers,
      meta: 'Fleet personnel',
      icon: MdPerson,
      onClick: () => loadViewData('drivers'),
    },
  ];

  return (
    <div className="saas-dashboard">
      <div className="saas-kpi-grid">
        {kpiCards.map(({ label, value, meta, icon: Icon, accent, onClick }) => (
          <button
            key={label}
            type="button"
            className={`saas-kpi-card ${accent ? 'is-accent' : ''}`}
            onClick={onClick}
          >
            <div className="saas-kpi-head">
              <span className="saas-kpi-label">{label}</span>
              <span className="saas-kpi-icon">
                <Icon size={18} />
              </span>
            </div>
            <div className="saas-kpi-value">{value}</div>
            <div className="saas-kpi-foot">
              <span>{meta}</span>
              <MdChevronRight size={18} />
            </div>
          </button>
        ))}
      </div>

      <div className="saas-dashboard-panels">
        {/* Recent Activity Log */}
        <section className="saas-panel">
          <div
            className="saas-panel-header"
            onClick={() => setIsActivityLogOpen(!isActivityLogOpen)}
          >
            <div className="saas-panel-title-group">
              <div className="saas-panel-icon">
                <MdHistory size={18} />
              </div>
              <div>
                <h2 className="saas-panel-title">Recent Activity</h2>
                <p className="saas-panel-sub">
                  {activitiesList.length} event{activitiesList.length === 1 ? '' : 's'} recorded
                </p>
              </div>
            </div>
            <div className="saas-panel-actions">
              {isActivityLogOpen && activitiesList.length > 0 && (
                <button
                  type="button"
                  className="saas-btn-danger-ghost"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteAllActivities();
                  }}
                >
                  <MdDelete size={16} />
                  <span>Clear all</span>
                </button>
              )}
              <MdExpandMore
                size={22}
                className={`saas-chevron ${isActivityLogOpen ? 'open' : ''}`}
              />
            </div>
          </div>

          {isActivityLogOpen && (
            <div className="saas-panel-body">
              {activitiesList.length === 0 ? (
                <p className="saas-empty-text">No recent activity yet.</p>
              ) : (
                <div className="saas-activity-list">
                  {activitiesList.map((activity, index) => (
                    <div key={activity.id || index} className="saas-activity-row">
                      <div className="saas-activity-dot" />
                      <div className="saas-activity-main">
                        <p className="saas-activity-text">{activity.action_text}</p>
                        <span className="saas-activity-time">
                          {activity.created_at
                            ? new Date(activity.created_at).toLocaleString(undefined, {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit',
                              })
                            : 'Recently'}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="saas-icon-btn-sm danger"
                        onClick={() => handleDeleteActivityClick(activity)}
                        title="Delete activity"
                      >
                        <MdDelete size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>

        {/* Urgent Backlog Tasks */}
        <section className="saas-panel">
          <div
            className="saas-panel-header"
            onClick={() => setIsUrgentBacklogOpen(!isUrgentBacklogOpen)}
          >
            <div className="saas-panel-title-group">
              <div className="saas-panel-icon is-danger">
                <MdList size={18} />
              </div>
              <div>
                <h2 className="saas-panel-title">Urgent Backlog</h2>
                <p className="saas-panel-sub">
                  {dashboardBacklogs.length} pending task{dashboardBacklogs.length === 1 ? '' : 's'}
                </p>
              </div>
            </div>
            <div className="saas-panel-actions">
              <button
                type="button"
                className="saas-btn-ghost-sm"
                onClick={(e) => {
                  e.stopPropagation();
                  loadViewData('backlog');
                }}
              >
                View all
              </button>
              <MdExpandMore
                size={22}
                className={`saas-chevron ${isUrgentBacklogOpen ? 'open' : ''}`}
              />
            </div>
          </div>

          {isUrgentBacklogOpen && (
            <div className="saas-panel-body">
              {dashboardBacklogs.length === 0 ? (
                <p className="saas-empty-text">Everything is on schedule.</p>
              ) : (
                <div className="saas-backlog-list">
                  {dashboardBacklogs.map((task) => (
                    <div key={task.id} className="saas-backlog-row">
                      <div>
                        <span className="saas-backlog-order">
                          {task.order_id || '#ORD-UNKNOWN'}
                        </span>
                        <p className="saas-backlog-title">{task.task_title}</p>
                      </div>
                      <span
                        className={`saas-pill ${
                          task.priority === 'High' ? 'is-danger' : 'is-warning'
                        }`}
                      >
                        {task.priority}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
