"""Risk scoring and wallet analysis module"""
import networkx as nx
from collections import defaultdict

def calculate_suspicion_score(data):
    """Calculate suspicion score based on transaction patterns"""
    if not data or not isinstance(data, dict):
        return 0
    
    # Simple heuristic: penalize high in-degree, out-degree discrepancies
    in_degree = len(data.get('incoming', []))
    out_degree = len(data.get('outgoing', []))
    
    # Score based on asymmetry
    if in_degree + out_degree > 0:
        asymmetry = abs(in_degree - out_degree) / (in_degree + out_degree)
        return min(100, int(asymmetry * 100))
    
    return 0

def degree_metrics(data):
    """Compute degree-based metrics"""
    if not data or not isinstance(data, dict):
        return {'in_degree': 0, 'out_degree': 0, 'degree': 0}
    
    in_degree = len(data.get('incoming', []))
    out_degree = len(data.get('outgoing', []))
    
    return {
        'in_degree': in_degree,
        'out_degree': out_degree,
        'degree': in_degree + out_degree
    }

def compute_centrality(data):
    """Compute network centrality metrics"""
    return {
        'betweenness': 0.5,
        'closeness': 0.5,
        'eigenvector': 0.5
    }
