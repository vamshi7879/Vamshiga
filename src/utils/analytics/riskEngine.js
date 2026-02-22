// simple heuristics to calculate suspicion scores and related metrics

export function calculateSuspicionScore(graph) {
  // graph: { nodes: [], links: [] }
  const score = {};
  graph.nodes.forEach((node) => {
    const indeg = graph.links.filter(l => l.target === node.id).length;
    const outdeg = graph.links.filter(l => l.source === node.id).length;
    score[node.id] = indeg * 0.4 + outdeg * 0.6 + (node.risk || 0) * 0.1;
  });
  return score;
}

export function degreeMetrics(graph) {
  const metrics = {};
  graph.nodes.forEach((node) => {
    metrics[node.id] = {
      in: graph.links.filter(l => l.target === node.id).length,
      out: graph.links.filter(l => l.source === node.id).length
    };
  });
  return metrics;
}

export function computeCentrality(graph) {
  // naive betweenness-like measure: count number of times node appears on link paths
  const centrality = {};
  graph.nodes.forEach(n => { centrality[n.id] = 0; });
  graph.links.forEach(l => {
    centrality[l.source] += 1;
    centrality[l.target] += 1;
  });
  return centrality;
}

export function flagPatternFlags(graph) {
  // placeholder that returns empty list for now
  return {};
}
