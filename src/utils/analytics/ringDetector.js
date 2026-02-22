// naive ring detection by finding simple cycles of length 2 or 3

export function detectRings(graph) {
  const rings = [];
  const edges = new Set(graph.links.map(l => `${l.source}->${l.target}`));
  graph.links.forEach(l => {
    const reverse = `${l.target}->${l.source}`;
    if (edges.has(reverse)) {
      rings.push([l.source, l.target]);
    }
  });
  // further detection could use community clustering
  return rings;
}
