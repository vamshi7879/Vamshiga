// trace multi-hop transactions within the graph data

export function traceFundFlow(graph, startId, maxHops = 3) {
  const adjacency = {};
  graph.nodes.forEach(n => { adjacency[n.id] = []; });
  graph.links.forEach(l => {
    adjacency[l.source].push(l.target);
  });

  const paths = [];
  const dfs = (node, depth, path) => {
    if (depth > maxHops) return;
    const neighbors = adjacency[node] || [];
    neighbors.forEach(nbr => {
      const newPath = [...path, nbr];
      paths.push(newPath);
      dfs(nbr, depth + 1, newPath);
    });
  };
  dfs(startId, 1, [startId]);
  return paths;
}
