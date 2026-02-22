"""Cartel / ring detection using Louvain clustering."""
import networkx as nx
from networkx.algorithms import community


def detect_rings(transactions):
    """Group wallets into communities that may represent rings.

    A very simple approach using greedy modularity communities over the
    undirected version of the graph.
    """
    G = nx.DiGraph()
    for tx in transactions:
        src = tx.get('source')
        dst = tx.get('target')
        if src and dst:
            G.add_edge(src, dst)
    # use undirected graph for community detection
    und = G.to_undirected()
    communities = community.greedy_modularity_communities(und)
    # format as list of lists
    return [list(c) for c in communities]
