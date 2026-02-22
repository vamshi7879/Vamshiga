// compute aggregated data for heatmap charts

import { detectRings } from './ringDetector';

export function riskDistribution(graph) {
  const buckets = { low:0, medium:0, high:0 };
  graph.nodes.forEach(n => {
    if (n.risk < 33) buckets.low++;
    else if (n.risk < 66) buckets.medium++;
    else buckets.high++;
  });
  return buckets;
}

export function transactionVolumeOverTime(graph) {
  // assume links have a `timestamp` field
  const counts = {};
  graph.links.forEach(l => {
    const date = l.timestamp ? l.timestamp.split('T')[0] : 'unknown';
    counts[date] = (counts[date] || 0) + (l.value || 1);
  });
  return counts;
}

export function walletClusters(graph) {
  // reuse ring detection as clusters
  return detectRings(graph);
}

export function timeLaunderingSpikes(graph) {
  const volumes = transactionVolumeOverTime(graph);
  const spikes = [];
  Object.entries(volumes).forEach(([date, vol]) => {
    if (vol > 1000) spikes.push({ date, vol });
  });
  return spikes;
}
