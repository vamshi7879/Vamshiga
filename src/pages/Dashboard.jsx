import React from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { riskDistribution, transactionVolumeOverTime } from '../utils/analytics/heatmapUtils';

const Dashboard = ({ graphData }) => {
  if (!graphData || !graphData.nodes || graphData.nodes.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center text-gray-500">
        <p className="text-lg">Upload a CSV file to see the dashboard</p>
      </div>
    );
  }

  const riskDist = riskDistribution(graphData);
  const volumeData = Object.entries(transactionVolumeOverTime(graphData)).map(([date, vol]) => ({ date, vol }));
  
  const riskChartData = [
    { name: 'Low Risk', value: riskDist.low, color: '#22c55e' },
    { name: 'Medium Risk', value: riskDist.medium, color: '#f59e0b' },
    { name: 'High Risk', value: riskDist.high, color: '#ef4444' }
  ];

  return (
    <div className="w-full h-full p-6 overflow-y-auto bg-gradient-to-br from-white/40 via-yellow-50/30 to-amber-50/20">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Threat Intelligence Dashboard</h2>
        <p className="text-gray-600">Comprehensive analysis of your transaction network</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk Distribution */}
        <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg border-2 border-yellow-200">
          <h3 className="text-xl font-bold mb-4 text-gray-900">Risk Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={riskChartData}
                cx="50%"
                cy="50%"
                labelLine={true}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {riskChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Transaction Volume */}
        <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg border-2 border-yellow-200">
          <h3 className="text-xl font-bold mb-4 text-gray-900">Transaction Volume Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={volumeData}>
              <XAxis dataKey="date" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '8px' }} />
              <Bar dataKey="vol" fill="#f59e0b" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Network Stats */}
        <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg border-2 border-yellow-200">
          <h3 className="text-xl font-bold mb-4 text-gray-900">Network Statistics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-gray-700">Total Nodes</span>
              <span className="text-2xl font-bold text-blue-600">{graphData.nodes.length}</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-gray-700">Total Transactions</span>
              <span className="text-2xl font-bold text-orange-600">{graphData.links.length}</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-gray-700">High Risk Nodes</span>
              <span className="text-2xl font-bold text-red-600">{riskDist.high}</span>
            </div>
          </div>
        </div>

        {/* Risk Summary */}
        <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg border-2 border-yellow-200">
          <h3 className="text-xl font-bold mb-4 text-gray-900">Risk Summary</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-gray-700">Low Risk Wallets</span>
              <span className="ml-auto font-bold text-gray-900">{riskDist.low}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <span className="text-gray-700">Medium Risk Wallets</span>
              <span className="ml-auto font-bold text-gray-900">{riskDist.medium}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-gray-700">High Risk Wallets</span>
              <span className="ml-auto font-bold text-gray-900">{riskDist.high}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
