import React from 'react';
import { detectRings } from '../utils/analytics/ringDetector';
import { AlertTriangle, Network } from 'lucide-react';

const Rings = ({ graphData }) => {
  const rings = detectRings(graphData || { nodes: [], links: [] });

  return (
    <div className="w-full h-full p-8 overflow-y-auto bg-gradient-to-br from-white/40 via-yellow-50/30 to-amber-50/20">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Syndicate Network Analysis</h2>
        <p className="text-gray-600">Detected money laundering rings and suspicious circular patterns</p>
      </div>

      {/* Summary Card */}
      <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white p-6 rounded-xl shadow-lg border-2 border-red-300 mb-8">
        <div className="flex items-center gap-4">
          <AlertTriangle className="h-8 w-8" />
          <div>
            <p className="font-semibold text-lg">{rings.length} Potential Ring{rings.length !== 1 ? 's' : ''} Detected</p>
            <p className="text-red-100">Monitor these circular transaction patterns closely</p>
          </div>
        </div>
      </div>

      {/* Rings Grid */}
      {rings.length === 0 ? (
        <div className="bg-white/90 backdrop-blur-sm p-12 rounded-xl shadow-lg border-2 border-yellow-200 text-center">
          <Network className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600 text-lg">No suspicious rings detected in your transaction network.</p>
          <p className="text-gray-500 text-sm mt-2">Upload more transaction data to improve detection accuracy.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {rings.map((ring, i) => (
            <div
              key={i}
              className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg border-2 border-red-300 hover:border-red-500 transition-all hover:shadow-xl"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center font-bold">
                  {i + 1}
                </div>
                <h4 className="text-lg font-bold text-gray-900">Syndicate Ring</h4>
                <span className="ml-auto text-sm bg-red-100 text-red-700 px-3 py-1 rounded-full font-semibold">
                  {ring.length} nodes
                </span>
              </div>

              {/* Ring Visualization */}
              <div className="bg-gradient-to-br from-red-50 to-orange-50 p-4 rounded-lg border border-red-200 mb-4">
                <div className="flex flex-wrap items-center gap-2 justify-center">
                  {ring.map((node, j) => (
                    <React.Fragment key={j}>
                      <div className="bg-red-500 text-white px-3 py-2 rounded-lg font-mono text-sm font-semibold whitespace-nowrap">
                        {node}
                      </div>
                      {j < ring.length - 1 && <span className="text-red-400">↔</span>}
                      {j === ring.length - 1 && <span className="text-red-400">↔</span>}
                    </React.Fragment>
                  ))}
                  <span className="text-red-600 text-sm">({ring[0]})</span>
                </div>
              </div>

              {/* Ring Details */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-700">Ring Members:</span>
                  <span className="font-semibold text-gray-900">{ring.length}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-700">Pattern Type:</span>
                  <span className="font-semibold text-red-700">Circular Flow</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-700">Risk Level:</span>
                  <span className="font-semibold text-red-700 text-lg">CRITICAL</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Rings;
