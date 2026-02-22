import React, { useState } from 'react';
import { traceFundFlow } from '../utils/analytics/flowTracer';
import { ArrowRight } from 'lucide-react';

const FlowTrace = ({ graphData }) => {
  const [startNode, setStartNode] = useState('');
  const [paths, setPaths] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const runTrace = () => {
    if (!startNode.trim()) {
      alert('Please enter a starting wallet address');
      return;
    }
    if (!graphData || graphData.nodes.length === 0) {
      alert('No transaction data loaded. Please upload a CSV file first.');
      return;
    }
    
    setIsLoading(true);
    setTimeout(() => {
      const result = traceFundFlow(graphData, startNode, 4);
      setPaths(result);
      setIsLoading(false);
    }, 300);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      runTrace();
    }
  };

  return (
    <div className="w-full h-full p-8 overflow-y-auto bg-gradient-to-br from-white/40 via-yellow-50/30 to-amber-50/20">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Fund Flow Tracer</h2>
        <p className="text-gray-600">Trace the movement of funds through the network</p>
      </div>

      {/* Input Section */}
      <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg border-2 border-yellow-200 mb-8">
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Starting Wallet Address</label>
            <input
              type="text"
              value={startNode}
              onChange={(e) => setStartNode(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter wallet address (e.g., wallet_001)"
              className="w-full px-4 py-3 border-2 border-yellow-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-gray-900 placeholder-gray-500"
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={runTrace}
              disabled={isLoading}
              className="px-8 py-3 bg-gradient-to-r from-yellow-500 to-amber-500 text-white font-bold rounded-lg hover:from-yellow-600 hover:to-amber-600 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Tracing...' : 'Trace Flow'}
            </button>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg border-2 border-yellow-200">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Transaction Paths</h3>
        
        {paths.length === 0 && startNode && (
          <div className="text-center py-8 text-gray-500">
            <p>No flows found from this wallet. Try another address.</p>
          </div>
        )}

        {paths.length > 0 && (
          <div className="space-y-4">
            {paths.map((path, i) => (
              <div key={i} className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border border-blue-200">
                <div className="font-semibold text-gray-900 mb-3">Path {i + 1}:</div>
                <div className="flex items-center flex-wrap gap-2">
                  {path.map((node, j) => (
                    <React.Fragment key={j}>
                      <div className="bg-blue-500 text-white px-4 py-2 rounded-lg font-mono text-sm font-semibold">
                        {node}
                      </div>
                      {j < path.length - 1 && (
                        <ArrowRight className="h-5 w-5 text-blue-500" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
                <div className="mt-2 text-xs text-gray-600">
                  {path.length} hop{path.length !== 1 ? 's' : ''}
                </div>
              </div>
            ))}
          </div>
        )}

        {!startNode && (
          <div className="text-center py-12 text-gray-400">
            <p className="text-lg">Enter a wallet address and click "Trace Flow" to see transaction paths</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FlowTrace;
