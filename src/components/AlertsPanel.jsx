import React from 'react';
import { AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

const AlertsPanel = ({ alerts, onAlertClick, onDismiss }) => {
  if (!alerts || alerts.length === 0) {
    return (
      <div className="bg-white/90 backdrop-blur-md rounded-lg shadow-2xl border-2 border-yellow-400/50 p-4 h-full flex items-center justify-center text-gray-600">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 mx-auto mb-2 opacity-50 text-yellow-400" />
          <p className="text-sm">No alerts</p>
        </div>
      </div>
    );
  }

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical':
        return <AlertCircle className="h-4 w-4" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <Info className="h-4 w-4" />;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'warning':
        return 'bg-orange-50 border-orange-200 text-orange-800';
      default:
        return 'bg-blue-50 border-blue-200 text-blue-800';
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-lg shadow-2xl border-2 border-yellow-400/50 p-4 h-full flex flex-col">
      <h2 className="text-xl font-bold mb-4 text-yellow-600 flex items-center gap-2">
        <AlertCircle className="h-5 w-5" />
        Alerts & Notifications
      </h2>
      <div className="flex-1 overflow-y-auto space-y-2">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`border rounded-lg p-3 cursor-pointer hover:shadow-md transition-all ${getSeverityColor(
              alert.severity
            )}`}
            onClick={() => onAlertClick(alert)}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2 flex-1">
                <div className="mt-0.5">{getSeverityIcon(alert.severity)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold uppercase">
                      {alert.severity}
                    </span>
                    <span className="text-xs text-gray-500">
                      {formatTimestamp(alert.timestamp)}
                    </span>
                  </div>
                  <p className="text-sm font-medium break-words">{alert.message}</p>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDismiss(alert.id);
                }}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertsPanel;

