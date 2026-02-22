"""Wallet risk scoring, degree metrics and centrality calculations."""
import networkx as nx


def calculate_suspicion_score(graph_data):
    """Return a suspicion score for each node based on simple heuristics."""
    score = {}
    # graph_data may be a list of edges or a networkx graph
    if isinstance(graph_data, nx.Graph):
        G = graph_data
    else:
        G = nx.DiGraph()
        for tx in graph_data:
            src = tx.get('source')
            dst = tx.get('target')
            if src and dst:
                G.add_edge(src, dst)
    for node in G.nodes():
        indeg = G.in_degree(node)
        outdeg = G.out_degree(node)
        score[node] = indeg * 0.4 + outdeg * 0.6
    return score


def degree_metrics(graph_data):
    """Return degree metrics (in/out degrees) for each wallet."""
    metrics = {}
    if isinstance(graph_data, nx.Graph):
        G = graph_data
    else:
        G = nx.DiGraph()
        for tx in graph_data:
            src = tx.get('source')
            dst = tx.get('target')
            if src and dst:
                G.add_edge(src, dst)
    for node in G.nodes():
        metrics[node] = {
            'in': G.in_degree(node),
            'out': G.out_degree(node)
        }
    return metrics


def compute_centrality(graph_data):
    """Compute betweenness centrality as a proxy for importance."""
    if not isinstance(graph_data, nx.Graph):
        G = nx.DiGraph()
        for tx in graph_data:
            src = tx.get('source')
            dst = tx.get('target')
            if src and dst:
                G.add_edge(src, dst)
    else:
        G = graph_data
    return nx.betweenness_centrality(G)
