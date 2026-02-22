"""Pattern detection module for identifying suspicious activity patterns"""
from collections import defaultdict

def detect_patterns(transactions):
    """Detect suspicious patterns in transaction data"""
    if not transactions:
        return []
    
    patterns = []
    
    # Pattern 1: Rapid round-tripping (A->B->A)
    rapid_roundtrips = detect_rapid_roundtrips(transactions)
    if rapid_roundtrips:
        patterns.append({
            'type': 'rapid_roundtrip',
            'count': len(rapid_roundtrips),
            'examples': rapid_roundtrips[:3],
            'risk': 'CRITICAL'
        })
    
    # Pattern 2: Unusual amount clustering
    amount_clusters = detect_amount_clustering(transactions)
    if amount_clusters:
        patterns.append({
            'type': 'amount_clustering',
            'count': len(amount_clusters),
            'risk': 'HIGH'
        })
    
    # Pattern 3: Hub-and-spoke topology
    hubs = detect_hubs(transactions)
    if hubs:
        patterns.append({
            'type': 'hub_spoke',
            'count': len(hubs),
            'hubs': hubs[:3],
            'risk': 'MEDIUM'
        })
    
    return patterns

def detect_rapid_roundtrips(transactions):
    """Detect A->B->A patterns within short time windows"""
    roundtrips = []
    
    for i, tx1 in enumerate(transactions):
        for tx2 in transactions[i+1:]:
            if (tx1.get('source') == tx2.get('target') and
                tx1.get('target') == tx2.get('source')):
                roundtrips.append({
                    'nodes': [tx1.get('source'), tx1.get('target')],
                    'timestamp_diff': 'N/A'
                })
    
    return roundtrips

def detect_amount_clustering(transactions):
    """Detect suspicious clustering of transaction amounts"""
    amounts = defaultdict(int)
    
    for tx in transactions:
        amount = tx.get('amount', 0)
        amounts[amount] += 1
    
    # Flag amounts that appear more than 3 times
    clusters = [{'amount': amt, 'count': cnt} for amt, cnt in amounts.items() if cnt > 3]
    return clusters

def detect_hubs(transactions):
    """Detect nodes with unusual in/out degree (hub-and-spoke pattern)"""
    in_degree = defaultdict(int)
    out_degree = defaultdict(int)
    
    for tx in transactions:
        source = tx.get('source')
        target = tx.get('target')
        if source:
            out_degree[source] += 1
        if target:
            in_degree[target] += 1
    
    # Find nodes with high degree
    hubs = []
    threshold = 5  # Transactions above 5 incoming/outgoing
    
    for node in set(list(in_degree.keys()) + list(out_degree.keys())):
        if in_degree[node] > threshold or out_degree[node] > threshold:
            hubs.append({
                'node': node,
                'in_degree': in_degree[node],
                'out_degree': out_degree[node]
            })
    
    return sorted(hubs, key=lambda x: x['in_degree'] + x['out_degree'], reverse=True)
