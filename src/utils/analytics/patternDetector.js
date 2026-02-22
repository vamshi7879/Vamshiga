// laundering pattern detection algorithms

export function detectPeelChains(graph) {
  // look for decreasing amounts along a path
  const chains = [];
  graph.links.forEach((link, idx) => {
    const next = graph.links[idx + 1];
    if (next && next.amount < link.amount) {
      chains.push([link, next]);
    }
  });
  return chains;
}

export function detectFanOut(graph, threshold = 3) {
  const count = {};
  graph.links.forEach(l => { count[l.source] = (count[l.source] || 0) + 1; });
  return Object.keys(count).filter(w => count[w] >= threshold);
}

export function detectLooping(graph) {
  const loops = [];
  const edges = new Set(graph.links.map(l => `${l.source}->${l.target}`));
  graph.links.forEach(l => {
    if (edges.has(`${l.target}->${l.source}`)) {
      loops.push([l.source, l.target]);
    }
  });
  return loops;
}

export function detectRapidTransfers(graph, timeField='timestamp', deltaSecs=60) {
  const rapid = [];
  const sorted = [...graph.links].sort((a,b) => new Date(a[timeField]) - new Date(b[timeField]));
  for (let i=1; i<sorted.length; i++) {
    const prev = new Date(sorted[i-1][timeField]);
    const curr = new Date(sorted[i][timeField]);
    if ((curr - prev)/1000 < deltaSecs) rapid.push(sorted[i]);
  }
  return rapid;
}
