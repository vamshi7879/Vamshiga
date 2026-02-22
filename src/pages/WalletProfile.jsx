import React from 'react';
import { ArrowDownLeft, ArrowUpRight, TrendingUp } from 'lucide-react';

const WalletProfile = ({ walletId, metrics }) => {
  if (!walletId) {
    return (
      <div className="w-full h-full flex items-center justify-center text-gray-500 bg-gradient-to-br from-white/40 via-yellow-50/30 to-amber-50/20">
        <div className="text-center">
          <p className="text-lg font-semibold">Select a wallet from the graph to view details</p>
        </div>
      </div>
    );
  }

  const score = metrics?.suspicionScores?.[walletId] ?? 0;
  const deg = metrics?.degrees?.[walletId] || { in: 0, out: 0 };
  const centrality = metrics?.centralities?.[walletId] ?? 0;

  const getRiskLevel = (score) => {
    if (score < 30) return { level: 'Low', color: 'green', bgColor: 'bg-green-50', borderColor: 'border-green-300' };
    if (score < 70) return { level: 'Medium', color: 'amber', bgColor: 'bg-amber-50', borderColor: 'border-amber-300' };
    return { level: 'High', color: 'red', bgColor: 'bg-red-50', borderColor: 'border-red-300' };
  };

  const riskInfo = getRiskLevel(score);

  return (
    <div className="w-full h-full p-8 overflow-y-auto bg-gradient-to-br from-white/40 via-yellow-50/30 to-amber-50/20">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Wallet Profile</h2>
        <p className="text-gray-600 font-mono text-lg">{walletId}</p>
      </div>

      {/* Risk Level Card */}
      <div className={`${riskInfo.bgColor} backdrop-blur-sm p-8 rounded-xl shadow-lg border-2 ${riskInfo.borderColor} mb-8`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm font-semibold mb-2">RISK LEVEL</p>
            <p className={`text-4xl font-bold text-${riskInfo.color}-700`}>{riskInfo.level}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm font-semibold mb-2">SUSPICION SCORE</p>
            <div className="flex items-baseline gap-2">
              <span className={`text-5xl font-bold text-${riskInfo.color}-700`}>{score.toFixed(1)}</span>
              <span className="text-gray-600">/100</span>
            </div>
          </div>
        </div>
        
        {/* Risk Score Bar */}
        <div className="mt-6">
          <div className="w-full bg-gray-300 rounded-full h-3 overflow-hidden">
            <div
              className={`h-full bg-${riskInfo.color}-500 transition-all`}
              style={{ width: `${Math.min(score, 100)}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {/* In-Degree */}
        <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg border-2 border-blue-200">
          <div className="flex items-center gap-3 mb-3">
            <ArrowDownLeft className="h-6 w-6 text-blue-600" />
            <h3 className="text-sm font-semibold text-gray-700">Incoming Transactions</h3>
          </div>
          <p className="text-3xl font-bold text-blue-600">{deg.in}</p>
          <p className="text-xs text-gray-600 mt-2">Funds received from {deg.in} source{deg.in !== 1 ? 's' : ''}</p>
        </div>

        {/* Out-Degree */}
        <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg border-2 border-orange-200">
          <div className="flex items-center gap-3 mb-3">
            <ArrowUpRight className="h-6 w-6 text-orange-600" />
            <h3 className="text-sm font-semibold text-gray-700">Outgoing Transactions</h3>
          </div>
          <p className="text-3xl font-bold text-orange-600">{deg.out}</p>
          <p className="text-xs text-gray-600 mt-2">Funds sent to {deg.out} destination{deg.out !== 1 ? 's' : ''}</p>
        </div>

        {/* Centrality */}
        <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg border-2 border-purple-200">
          <div className="flex items-center gap-3 mb-3">
            <TrendingUp className="h-6 w-6 text-purple-600" />
            <h3 className="text-sm font-semibold text-gray-700">Network Centrality</h3>
          </div>
          <p className="text-3xl font-bold text-purple-600">{(centrality * 100).toFixed(1)}%</p>
          <p className="text-xs text-gray-600 mt-2">Importance in network topology</p>
        </div>
      </div>

      {/* Detailed Analysis */}
      <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg border-2 border-yellow-200">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Detailed Analysis</h3>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center py-3 border-b border-gray-200">
            <span className="text-gray-700">Total Transactions</span>
            <span className="font-semibold text-gray-900">{deg.in + deg.out}</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-gray-200">
            <span className="text-gray-700">Transaction Balance</span>
            <span className="font-semibold text-gray-900">{deg.in > deg.out ? 'Receiver' : deg.out > deg.in ? 'Sender' : 'Balanced'}</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-gray-200">
            <span className="text-gray-700">Degree Ratio</span>
            <span className="font-semibold text-gray-900">{((deg.in / (deg.in + deg.out + 1)) * 100).toFixed(1)}% in, {((deg.out / (deg.in + deg.out + 1)) * 100).toFixed(1)}% out</span>
          </div>
          <div className="flex justify-between items-center py-3">
            <span className="text-gray-700">Network Impact Score</span>
            <span className={`font-semibold text-lg ${riskInfo.color === 'green' ? 'text-green-600' : riskInfo.color === 'amber' ? 'text-amber-600' : 'text-red-600'}`}>
              {(centrality * score / 100).toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletProfile;
