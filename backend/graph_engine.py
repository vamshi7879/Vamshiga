"""Graph building utilities used by the backend.

The frontend may eventually call endpoints in app.py which delegate to these
functions; for now they exist to illustrate where graph algorithms live.
"""

import csv
import networkx as nx
from collections import defaultdict


def load_transactions(path="transactions.csv"):
    """Load transactions from a CSV file and return a list of dicts."""
    txs = []
    try:
        with open(path, newline="", encoding="utf-8") as f:
            reader = csv.DictReader(f)
            for row in reader:
                txs.append(row)
    except FileNotFoundError:
        # no data yet, just return empty list
        pass
    return txs


def build_directed_graph(transactions):
    """Convert a list of transaction dicts into a NetworkX DiGraph."""
    G = nx.DiGraph()
    for tx in transactions:
        src = tx.get('source') or tx.get('from')
        dst = tx.get('target') or tx.get('to')
        amount = float(tx.get('amount', 0))
        if src and dst:
            if not G.has_node(src):
                G.add_node(src)
            if not G.has_node(dst):
                G.add_node(dst)
            G.add_edge(src, dst, amount=amount)
    return G


def multi_hop_paths(graph, start, hops):
    """Return all nodes reachable from *start* within *hops* steps."""
    paths = []
    def dfs(node, depth, current):
        if depth > hops:
            return
        for nbr in graph.successors(node):
            new_path = current + [nbr]
            paths.append(new_path)
            dfs(nbr, depth+1, new_path)
    dfs(start, 1, [start])
    return paths
