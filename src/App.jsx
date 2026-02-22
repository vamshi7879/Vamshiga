import React, { useState, useCallback } from 'react';
import { Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import LoginPage from './components/LoginPage';
import CSVUpload from './components/CSVUpload';
import GraphView from './components/GraphView';
import MetricsDashboard from './components/MetricsDashboard';
import AlertsPanel from './components/AlertsPanel';
import Dashboard from './pages/Dashboard';
import WalletProfile from './pages/WalletProfile';
import FlowTrace from './pages/FlowTrace';
import Rings from './pages/Rings';
import Reports from './pages/Reports';
import { parseCSV, generateGraphData, calculateMetrics, generateAlerts } from './utils/dataProcessor';
import { Search, Filter, X, LogOut, Bitcoin, Shield } from 'lucide-react';

function App() {
  // wrapper to pass route parameter to WalletProfile
  const WalletPage = () => {
    const { id } = useParams();
    return <WalletProfile walletId={id} metrics={metrics} />;
  };
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [csvData, setCsvData] = useState(null);
  const [fanGraphData, setFanGraphData] = useState({ nodes: [], links: [] });
  const [transactionGraphData, setTransactionGraphData] = useState({ nodes: [], links: [] });
  const [metrics, setMetrics] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [activeGraph, setActiveGraph] = useState('fan'); // 'fan' or 'transaction'
  const [highlightedNode, setHighlightedNode] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [riskThreshold, setRiskThreshold] = useState(0);
  const [dateFilter, setDateFilter] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleFileProcessed = async (file) => {
    try {
      const data = await parseCSV(file);
      setCsvData(data);

      // Generate graph data
      const graphData = generateGraphData(data);
      setFanGraphData(graphData);
      setTransactionGraphData(graphData);

      // Calculate metrics
      const calculatedMetrics = calculateMetrics(data, graphData);
      setMetrics(calculatedMetrics);

      // Generate alerts
      const generatedAlerts = generateAlerts(graphData, calculatedMetrics);
      setAlerts(generatedAlerts);
    } catch (error) {
      console.error('Error processing file:', error);
      alert('Error processing CSV file. Please check the file format.');
    }
  };

  const navigate = useNavigate();

  const handleNodeClick = useCallback((nodeId) => {
    setHighlightedNode(nodeId === highlightedNode ? null : nodeId);
    // navigate to wallet profile page
    navigate(`/wallet/${nodeId}`);
  }, [highlightedNode, navigate]);

  const handleAlertClick = useCallback((alert) => {
    if (alert.nodeId) {
      setHighlightedNode(alert.nodeId);
      setActiveGraph('fan');
    } else if (alert.sourceId && alert.targetId) {
      setHighlightedNode(alert.sourceId);
      setActiveGraph('transaction');
    }
  }, []);

  const handleDismissAlert = (alertId) => {
    setAlerts(alerts.filter(a => a.id !== alertId));
  };

  const clearFilters = () => {
    setSearchTerm('');
    setRiskThreshold(0);
    setDateFilter('');
    setHighlightedNode(null);
  };

  const handleLogin = (credentials) => {
    // Simple authentication - in production, this would verify with a backend
    setUser(credentials);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    // Reset all dashboard state
    setCsvData(null);
    setFanGraphData({ nodes: [], links: [] });
    setTransactionGraphData({ nodes: [], links: [] });
    setMetrics(null);
    setAlerts([]);
    setHighlightedNode(null);
    setSearchTerm('');
    setRiskThreshold(0);
  };

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="h-screen w-screen flex flex-col bg-gradient-to-br from-yellow-50 via-yellow-100 to-amber-100 overflow-hidden relative">
      {/* Animated golden background pattern */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(234, 179, 8, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(245, 158, 11, 0.3) 0%, transparent 50%), radial-gradient(circle at 40% 20%, rgba(251, 191, 36, 0.2) 0%, transparent 50%)`,
          backgroundSize: '100% 100%',
          animation: 'pulse 8s ease-in-out infinite'
        }}></div>
      </div>

      {/* Top Navigation Bar (restoring first) */}
      <nav className="bg-gradient-to-r from-[#800020] to-[#a00030] shadow-lg px-6 py-4 relative z-20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-yellow-400/20 blur-lg rounded-full"></div>
              <Bitcoin className="h-8 w-8 text-yellow-400 relative z-10" />
            </div>
            <h1 className="text-2xl font-bold text-white">CryptoShield</h1>
            <span className="text-yellow-400 text-sm font-medium hidden sm:inline">Analytics Dashboard</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-white hover:text-yellow-300 transition-colors font-medium">Home</Link>
            <Link to="/dashboard" className="text-white hover:text-yellow-300 transition-colors font-medium">Dashboard</Link>
            <Link to="/flow" className="text-white hover:text-yellow-300 transition-colors font-medium">Flow Explorer</Link>
            <Link to="/rings" className="text-white hover:text-yellow-300 transition-colors font-medium">Syndicate Map</Link>
            <Link to="/reports" className="text-white hover:text-yellow-300 transition-colors font-medium">Reports</Link>
          </div>

          {/* mobile menu button */}
          <div className="flex md:hidden items-center">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* mobile dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 bg-[#800020] rounded-lg shadow-lg p-4">
            <Link onClick={() => setMobileMenuOpen(false)} to="/" className="block text-white py-1">Home</Link>
            <Link onClick={() => setMobileMenuOpen(false)} to="/dashboard" className="block text-white py-1">Dashboard</Link>
            <Link onClick={() => setMobileMenuOpen(false)} to="/flow" className="block text-white py-1">Flow Explorer</Link>
            <Link onClick={() => setMobileMenuOpen(false)} to="/rings" className="block text-white py-1">Syndicate Map</Link>
            <Link onClick={() => setMobileMenuOpen(false)} to="/reports" className="block text-white py-1">Reports</Link>
          </div>
        )}

      </nav>

      {/* Main Content Area with Three Columns */}
      <div className="flex-1 flex overflow-hidden relative z-10">
        {/* Left Sidebar - CSV Upload (hidden on mobile) */}
        <div className="w-80 bg-white/80 backdrop-blur-md p-4 overflow-y-auto border-r-2 border-yellow-400/50 shadow-2xl flex-shrink-0 hidden md:block">
          <CSVUpload onFileProcessed={handleFileProcessed} />
        </div>

        {/* Center Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden bg-white/20 backdrop-blur-sm">
          {/* Search and Filter Bar */}
          <div className="bg-gradient-to-r from-yellow-400/80 to-amber-400/80 backdrop-blur-md border-b-2 border-yellow-500/50 px-6 py-4 flex items-center justify-between gap-4 flex-shrink-0 shadow-lg flex-wrap">
            <button
              className="block md:hidden text-yellow-800 font-semibold mb-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? 'Hide Filters' : 'Show Filters'}
            </button>

            <div className={`${mobileMenuOpen ? 'block' : 'hidden md:block'} flex-1 relative`}>
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-yellow-700" />
              <input
                type="text"
                placeholder="Search wallets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white/20 backdrop-blur-sm border-2 border-yellow-200 rounded-lg text-gray-900 placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-600 focus:border-yellow-600"
              />
            </div>

            <div className={`${mobileMenuOpen ? 'block' : 'hidden md:flex'} items-center gap-3 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg border border-yellow-200`}>
              <Filter className="h-4 w-4 text-yellow-700" />
              <input
                type="range"
                min="0"
                max="100"
                value={riskThreshold}
                onChange={(e) => setRiskThreshold(parseInt(e.target.value))}
                className="w-32 accent-yellow-600"
              />
              <span className="text-sm text-gray-900 font-semibold w-24">
                Risk: {riskThreshold}%
              </span>
            </div>

            {(searchTerm || riskThreshold > 0 || dateFilter) && (
              <button
                onClick={clearFilters}
                className={`${mobileMenuOpen ? 'block' : 'hidden md:flex'} flex items-center gap-2 px-4 py-2 bg-red-400/80 text-white rounded-lg hover:bg-red-500 transition-colors font-medium`}
              >
                <X className="h-4 w-4" />
                Clear
              </button>
            )}
          </div>

          {/* Routes Content */}
          <div className="flex-1 overflow-auto">
            <Routes>
              <Route
                path="/"
                element={
                  <div className="flex flex-col h-full p-4">
                    {/* Graph Tabs */}
                    <div className="bg-gradient-to-r from-yellow-400/90 to-amber-400/90 backdrop-blur-md border-b-2 border-yellow-500/50 px-6 py-3 flex gap-4 rounded-lg shadow-lg mb-4 flex-shrink-0">
                      <button
                        onClick={() => setActiveGraph('fan')}
                        className={`px-6 py-2 rounded-lg font-semibold transition-all transform ${
                          activeGraph === 'fan'
                            ? 'bg-white text-gray-900 shadow-xl scale-105 border-2 border-yellow-600'
                            : 'bg-white/70 text-gray-700 hover:bg-white hover:text-gray-900 border-2 border-yellow-400/50'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Shield className="h-4 w-4" />
                          Fan-In / Fan-Out
                        </div>
                      </button>
                      <button
                        onClick={() => setActiveGraph('transaction')}
                        className={`px-6 py-2 rounded-lg font-semibold transition-all transform ${
                          activeGraph === 'transaction'
                            ? 'bg-white text-gray-900 shadow-xl scale-105 border-2 border-yellow-600'
                            : 'bg-white/70 text-gray-700 hover:bg-white hover:text-gray-900 border-2 border-yellow-400/50'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Bitcoin className="h-4 w-4" />
                          Transaction Graph
                        </div>
                      </button>
                    </div>

                    {/* Graph Display */}
                    <div className="flex-1 bg-white/60 backdrop-blur-md rounded-lg shadow-lg p-4 overflow-hidden">
                      <GraphView
                        graphData={activeGraph === 'fan' ? fanGraphData : transactionGraphData}
                        graphType={activeGraph}
                        onNodeClick={handleNodeClick}
                        highlightedNode={highlightedNode}
                        searchTerm={searchTerm}
                        riskThreshold={riskThreshold}
                      />
                    </div>
                  </div>
                }
              />
              <Route path="/dashboard" element={<Dashboard graphData={transactionGraphData} />} />
              <Route path="/flow" element={<FlowTrace graphData={transactionGraphData} />} />
              <Route path="/rings" element={<Rings graphData={transactionGraphData} />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/wallet/:id" element={<WalletPage />} />
            </Routes>
          </div>
        </div>

        {/* Right Sidebar - Metrics and Alerts (only visible on large screens) */}
        <div className="w-96 bg-white/80 backdrop-blur-md p-4 overflow-y-auto border-l-2 border-yellow-400/50 shadow-2xl flex flex-col gap-4 flex-shrink-0 hidden lg:flex">
          <div className="flex-1 min-h-0 overflow-y-auto">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Metrics & Analysis</h3>
            <MetricsDashboard metrics={metrics} />
          </div>
          <div className="h-96 border-t-2 border-yellow-300 pt-4 overflow-y-auto">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Alerts</h3>
            <AlertsPanel
              alerts={alerts}
              onAlertClick={handleAlertClick}
              onDismiss={handleDismissAlert}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

