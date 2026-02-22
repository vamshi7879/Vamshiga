"""Flow tracing module for tracking transaction paths"""

def trace_flow(transactions, start_node, max_hops=3):
    """Trace fund flow from a starting node"""
    if not transactions or not start_node:
        return []
    
    path = [start_node]
    current = start_node
    hops = 0
    
    # Build simple path by following largest transactions
    while hops < max_hops:
        next_found = False
        for tx in transactions:
            if tx.get('source') == current:
                if tx.get('target') not in path:
                    current = tx['target']
                    path.append(current)
                    hops += 1
                    next_found = True
                    break
        
        if not next_found:
            break
    
    return path
