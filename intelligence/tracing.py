"""Fund flow tracing utilities."""
import networkx as nx


def trace_flow(transactions, start, hops=3):
    """Return all paths starting from *start* within *hops* steps."""
    G = nx.DiGraph()
    for tx in transactions:
        src = tx.get('source')
        dst = tx.get('target')
        if src and dst:
            G.add_edge(src, dst, **tx)
    paths = []
    def dfs(node, depth, path):
        if depth > hops:
            return
        for nbr in G.successors(node):
            new_path = path + [nbr]
            paths.append(new_path)
            dfs(nbr, depth+1, new_path)
    if start in G:
        dfs(start, 1, [start])
    return paths
