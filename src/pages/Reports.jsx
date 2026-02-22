import React, { useState } from 'react';
import { FileText, Download, Calendar } from 'lucide-react';

const Reports = () => {
  const [reportType, setReportType] = useState('summary');
  const [isGenerating, setIsGenerating] = useState(false);

  const generateReport = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const timestamp = new Date().toLocaleString();
      alert(`PDF Report Generated!\n\nType: ${reportType.replace('_', ' ').toUpperCase()}\nTimestamp: ${timestamp}\n\nNote: This is a demo. Full PDF export coming soon!`);
      setIsGenerating(false);
    }, 1500);
  };

  const reportOptions = [
    { id: 'summary', label: 'Executive Summary', description: 'High-level overview of detected threats' },
    { id: 'detailed', label: 'Detailed Analysis', description: 'Comprehensive pattern and ring analysis' },
    { id: 'risk_assessment', label: 'Risk Assessment', description: 'Individual wallet risk scores and metrics' },
    { id: 'investigation', label: 'Investigation Report', description: 'Full evidence for law enforcement' }
  ];

  return (
    <div className="w-full h-full p-8 overflow-y-auto bg-gradient-to-br from-white/40 via-yellow-50/30 to-amber-50/20">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Evidence Report Generator</h2>
        <p className="text-gray-600">Create professional reports for investigations and compliance</p>
      </div>

      {/* Report Type Selection */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {reportOptions.map((option) => (
          <div
            key={option.id}
            onClick={() => setReportType(option.id)}
            className={`cursor-pointer p-6 rounded-xl shadow-lg border-2 transition-all transform hover:scale-105 ${
              reportType === option.id
                ? 'bg-gradient-to-br from-blue-100 to-cyan-100 border-blue-500 shadow-xl'
                : 'bg-white/90 border-yellow-200 hover:border-yellow-400'
            }`}
          >
            <div className="flex items-start gap-4">
              <FileText className={`h-8 w-8 flex-shrink-0 ${reportType === option.id ? 'text-blue-600' : 'text-yellow-600'}`} />
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 mb-1">{option.label}</h3>
                <p className="text-sm text-gray-600">{option.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Generation Options */}
      <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg border-2 border-yellow-200 mb-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Report Options</h3>
        
        <div className="space-y-4 mb-8">
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" defaultChecked className="w-5 h-5 accent-yellow-500" />
            <span className="text-gray-700">Include Risk Scores</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" defaultChecked className="w-5 h-5 accent-yellow-500" />
            <span className="text-gray-700">Include Transaction Graphs</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" defaultChecked className="w-5 h-5 accent-yellow-500" />
            <span className="text-gray-700">Include Detected Rings</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" className="w-5 h-5 accent-yellow-500" />
            <span className="text-gray-700">Include Executive Summary</span>
          </label>
        </div>

        {/* Date Range */}
        <div className="mb-8">
          <label className="block text-sm font-semibold text-gray-700 mb-3">Report Date Range</label>
          <div className="flex gap-4">
            <input
              type="date"
              className="flex-1 px-4 py-2 border-2 border-yellow-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <span className="text-gray-500 self-center">to</span>
            <input
              type="date"
              className="flex-1 px-4 py-2 border-2 border-yellow-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={generateReport}
          disabled={isGenerating}
          className="w-full py-3 px-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Download className="h-5 w-5" />
          {isGenerating ? 'Generating Report...' : 'Generate & Download Report'}
        </button>
      </div>

      {/* Recent Reports */}
      <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg border-2 border-yellow-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Reports</h3>
        <div className="space-y-3">
          {['Executive Summary - Feb 20, 2026', 'Risk Assessment - Feb 19, 2026', 'Investigation Report - Feb 18, 2026'].map((report, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm font-semibold text-gray-900">{report}</p>
                </div>
              </div>
              <button className="text-blue-600 hover:text-blue-800 font-medium text-sm">
                Download
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reports;
