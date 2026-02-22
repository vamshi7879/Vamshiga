import React from 'react';
import { TrendingUp, AlertTriangle, Activity, Target } from 'lucide-react';

const MetricsDashboard = ({ metrics }) => {
  if (!metrics) {
    return (
      <div className="bg-white/90 backdrop-blur-md rounded-lg shadow-2xl border-2 border-yellow-400/50 p-6 h-full flex items-center justify-center text-gray-600">
        <p>No metrics available. Process a CSV file to see metrics.</p>
      </div>
    );
  }

  const metricCards = [
    {
      label: 'Accuracy',
      value: metrics.accuracy.toFixed(2) + '%',
      icon: Target,
      color: 'bg-blue-500'
    },
    {
      label: 'Precision',
      value: metrics.precision.toFixed(2) + '%',
      icon: TrendingUp,
      color: 'bg-green-500'
    },
    {
      label: 'Recall',
      value: metrics.recall.toFixed(2) + '%',
      icon: Activity,
      color: 'bg-purple-500'
    },
    {
      label: 'F1-Score',
      value: metrics.f1Score.toFixed(2) + '%',
      icon: Target,
      color: 'bg-orange-500'
    }
  ];

  const cm = metrics.confusionMatrix;
  const total = cm.truePositives + cm.falsePositives + cm.falseNegatives + cm.trueNegatives;

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-lg shadow-2xl border-2 border-yellow-400/50 p-6 h-full overflow-y-auto">
      <h2 className="text-xl font-bold mb-6 text-yellow-400 flex items-center gap-2">
        <Target className="h-5 w-5" />
        Metrics & KPI Dashboard
      </h2>

      {/* Classification Metrics */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {metricCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-lg p-4 border-2 border-yellow-400/20 hover:border-yellow-400/50 transition-all shadow-lg"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-300">{card.label}</span>
                <div className={`${card.color} p-2 rounded-lg shadow-md`}>
                  <Icon className="h-4 w-4 text-white" />
                </div>
              </div>
              <div className="text-2xl font-bold text-yellow-600">{card.value}</div>
            </div>
          );
        })}
      </div>

      {/* Confusion Matrix */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3 text-yellow-600">Confusion Matrix</h3>
        <div className="grid grid-cols-3 gap-2">
          <div></div>
          <div className="text-center text-sm font-medium text-yellow-600">Predicted Positive</div>
          <div className="text-center text-sm font-medium text-yellow-600">Predicted Negative</div>
          
          <div className="text-sm font-medium text-yellow-600 flex items-center">Actual Positive</div>
          <div
            className="bg-green-900/40 border-2 border-green-500/50 rounded p-3 text-center cursor-pointer hover:bg-green-900/60 hover:border-green-500 transition-all backdrop-blur-sm"
            title={`True Positive: ${cm.truePositives}`}
          >
            <div className="text-xs text-gray-300 mb-1">True Positive</div>
            <div className="text-lg font-bold text-green-400">{cm.truePositives}</div>
            <div className="text-xs text-gray-400">
              {((cm.truePositives / total) * 100).toFixed(1)}%
            </div>
          </div>
          <div
            className="bg-red-900/40 border-2 border-red-500/50 rounded p-3 text-center cursor-pointer hover:bg-red-900/60 hover:border-red-500 transition-all backdrop-blur-sm"
            title={`False Negative: ${cm.falseNegatives}`}
          >
            <div className="text-xs text-gray-300 mb-1">False Negative</div>
            <div className="text-lg font-bold text-red-400">{cm.falseNegatives}</div>
            <div className="text-xs text-gray-400">
              {((cm.falseNegatives / total) * 100).toFixed(1)}%
            </div>
          </div>
          
          <div className="text-sm font-medium text-yellow-600 flex items-center">Actual Negative</div>
          <div
            className="bg-orange-900/40 border-2 border-orange-500/50 rounded p-3 text-center cursor-pointer hover:bg-orange-900/60 hover:border-orange-500 transition-all backdrop-blur-sm"
            title={`False Positive: ${cm.falsePositives}`}
          >
            <div className="text-xs text-gray-300 mb-1">False Positive</div>
            <div className="text-lg font-bold text-orange-400">{cm.falsePositives}</div>
            <div className="text-xs text-gray-400">
              {((cm.falsePositives / total) * 100).toFixed(1)}%
            </div>
          </div>
          <div
            className="bg-blue-900/40 border-2 border-blue-500/50 rounded p-3 text-center cursor-pointer hover:bg-blue-900/60 hover:border-blue-500 transition-all backdrop-blur-sm"
            title={`True Negative: ${cm.trueNegatives}`}
          >
            <div className="text-xs text-gray-300 mb-1">True Negative</div>
            <div className="text-lg font-bold text-blue-400">{cm.trueNegatives}</div>
            <div className="text-xs text-gray-400">
              {((cm.trueNegatives / total) * 100).toFixed(1)}%
            </div>
          </div>
        </div>
      </div>

      {/* Additional KPIs */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-yellow-600">Additional KPIs</h3>
        
        <div className="bg-red-900/30 border-2 border-red-500/50 rounded-lg p-4 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-400" />
              <span className="font-medium text-gray-300">High-Risk Nodes</span>
            </div>
            <span className="text-2xl font-bold text-red-400">{metrics.highRiskNodes}</span>
          </div>
        </div>

        <div className="bg-orange-900/30 border-2 border-orange-500/50 rounded-lg p-4 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-orange-400" />
              <span className="font-medium text-gray-300">Suspicious Transactions</span>
            </div>
            <span className="text-2xl font-bold text-orange-400">{metrics.suspiciousTransactions}</span>
          </div>
        </div>

        <div className="bg-blue-900/30 border-2 border-blue-500/50 rounded-lg p-4 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-blue-400" />
              <span className="font-medium text-gray-300">Triggered Alerts</span>
            </div>
            <span className="text-2xl font-bold text-blue-400">{metrics.triggeredAlerts}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetricsDashboard;

