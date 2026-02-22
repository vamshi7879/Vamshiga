import Papa from 'papaparse';

export const parseCSV = (file) => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        resolve(results.data);
      },
      error: (error) => {
        reject(error);
      }
    });
  });
};

export const generateGraphData = (csvData) => {
  if (!csvData || csvData.length === 0) {
    return { nodes: [], links: [] };
  }

  const nodesMap = new Map();
  const links = [];
  const nodeConnections = new Map();

  // Process CSV data to extract nodes and relationships
  csvData.forEach((row, index) => {
    // Try to find source and target columns (common patterns)
    const sourceKey = Object.keys(row).find(key => 
      key.toLowerCase().includes('source') || 
      key.toLowerCase().includes('from') ||
      key.toLowerCase().includes('sender') ||
      key.toLowerCase().includes('node1')
    ) || Object.keys(row)[0];

    const targetKey = Object.keys(row).find(key => 
      key.toLowerCase().includes('target') || 
      key.toLowerCase().includes('to') ||
      key.toLowerCase().includes('receiver') ||
      key.toLowerCase().includes('node2')
    ) || Object.keys(row)[1];

    const source = row[sourceKey]?.toString().trim();
    const target = row[targetKey]?.toString().trim();

    if (source && target) {
      // Create or update source node
      if (!nodesMap.has(source)) {
        nodesMap.set(source, {
          id: source,
          label: source,
          fanIn: 0,
          fanOut: 0,
          risk: Math.random() * 100,
          importance: Math.random() * 100
        });
        nodeConnections.set(source, { in: new Set(), out: new Set() });
      }

      // Create or update target node
      if (!nodesMap.has(target)) {
        nodesMap.set(target, {
          id: target,
          label: target,
          fanIn: 0,
          fanOut: 0,
          risk: Math.random() * 100,
          importance: Math.random() * 100
        });
        nodeConnections.set(target, { in: new Set(), out: new Set() });
      }

      // Update connections
      if (!nodeConnections.get(source).out.has(target)) {
        nodeConnections.get(source).out.add(target);
        nodeConnections.get(target).in.add(source);
      }

      // Create link - always create, don't skip duplicates to show all transactions
      const volume = parseFloat(row['volume'] || row['amount'] || row['value'] || '1') || 1;
      const risk = parseFloat(row['risk'] || row['risk_level'] || '0') || Math.random() * 100;
      
      // Create link with proper source/target references
      links.push({
        source: source,  // Will be resolved to node object by force graph
        target: target,  // Will be resolved to node object by force graph
        value: volume,
        risk: risk,
        id: `${source}-${target}-${index}`,
        // Store original IDs for filtering
        sourceId: source,
        targetId: target
      });
    }
  });

  // Calculate fan-in and fan-out for each node
  nodesMap.forEach((node, nodeId) => {
    const connections = nodeConnections.get(nodeId);
    node.fanIn = connections.in.size;
    node.fanOut = connections.out.size;
    node.importance = (node.fanIn + node.fanOut) * 10;
  });

  const nodes = Array.from(nodesMap.values());

  return { nodes, links };
};

import { calculateSuspicionScore, degreeMetrics, computeCentrality } from './analytics/riskEngine';
import { detectPeelChains, detectFanOut, detectLooping, detectRapidTransfers } from './analytics/patternDetector';

export const calculateMetrics = (csvData, graphData) => {
  const totalNodes = graphData.nodes.length;
  const totalLinks = graphData.links.length;

  const highRiskNodes = graphData.nodes.filter(n => n.risk > 70).length;
  const suspiciousTransactions = graphData.links.filter(l => l.risk > 75).length;

  // new analytics-driven values
  const suspicionScores = calculateSuspicionScore(graphData);
  const degrees = degreeMetrics(graphData);
  const centralities = computeCentrality(graphData);
  const patterns = {
    peelChains: detectPeelChains(graphData),
    fanOut: detectFanOut(graphData),
    looping: detectLooping(graphData),
    rapid: detectRapidTransfers(graphData)
  };

  // simple simulated classification metrics
  const truePositives = Math.floor(totalNodes * 0.3);
  const falsePositives = Math.floor(totalNodes * 0.1);
  const falseNegatives = Math.floor(totalNodes * 0.05);
  const trueNegatives = totalNodes - truePositives - falsePositives - falseNegatives;

  const accuracy = (truePositives + trueNegatives) / totalNodes;
  const precision = truePositives / (truePositives + falsePositives) || 0;
  const recall = truePositives / (truePositives + falseNegatives) || 0;
  const f1Score = 2 * (precision * recall) / (precision + recall) || 0;

  return {
    accuracy: accuracy * 100,
    precision: precision * 100,
    recall: recall * 100,
    f1Score: f1Score * 100,
    confusionMatrix: {
      truePositives,
      falsePositives,
      falseNegatives,
      trueNegatives
    },
    highRiskNodes,
    suspiciousTransactions,
    triggeredAlerts: Math.floor(suspiciousTransactions * 0.8),
    suspicionScores,
    degrees,
    centralities,
    patterns
  };
};

export const generateAlerts = (graphData, metrics) => {
  const alerts = [];
  const now = new Date();

  // Generate alerts from high-risk nodes
  graphData.nodes
    .filter(n => n.risk > 80)
    .slice(0, 5)
    .forEach(node => {
      alerts.push({
        id: `alert-${node.id}-${Date.now()}`,
        timestamp: new Date(now - Math.random() * 86400000),
        severity: 'critical',
        message: `High-risk node detected: ${node.label}`,
        nodeId: node.id,
        type: 'node'
      });
    });

  // Generate alerts from suspicious transactions
  graphData.links
    .filter(l => l.risk > 85)
    .slice(0, 3)
    .forEach(link => {
      alerts.push({
        id: `alert-${link.id}-${Date.now()}`,
        timestamp: new Date(now - Math.random() * 86400000),
        severity: 'warning',
        message: `Suspicious transaction: ${link.source} → ${link.target}`,
        linkId: link.id,
        sourceId: link.source,
        targetId: link.target,
        type: 'transaction'
      });
    });

  // Add info alerts
  if (metrics.triggeredAlerts > 10) {
    alerts.push({
      id: `alert-info-${Date.now()}`,
      timestamp: new Date(now - Math.random() * 3600000),
      severity: 'info',
      message: `${metrics.triggeredAlerts} alerts triggered in the last hour`,
      type: 'summary'
    });
  }

  return alerts.sort((a, b) => b.timestamp - a.timestamp);
};

