"""Ring detection module for identifying money laundering rings"""
from collections import defaultdict, deque

def detect_rings(transactions):
    """Detect circular transaction patterns that indicate potential money laundering rings"""
    if not transactions:
        return []
    
    # Build adjacency list
    graph = defaultdict(list)
    for tx in transactions:
        source = tx.get('source')
        target = tx.get('target')
        if source and target:
            graph[source].append(target)
    
    rings = []
    visited = set()
    
    # Look for cycles using DFS
    def find_cycles_from_node(start):
        stack = [(start, [start], {start})]
        local_rings = []
        
        while stack:
            node, path, visited_in_path = stack.pop()
            
            for neighbor in graph.get(node, []):
                if neighbor == start and len(path) > 2:
                    local_rings.append(path[:])
                elif neighbor not in visited_in_path and len(path) < 5:
                    new_visited = visited_in_path.copy()
                    new_visited.add(neighbor)
                    stack.append((neighbor, path + [neighbor], new_visited))
        
        return local_rings
    
    # Find rings from each unvisited node
    for node in graph:
        if node not in visited:
            cycles = find_cycles_from_node(node)
            for cycle in cycles:
                # Normalize cycle representation to avoid duplicates
                min_idx = cycle.index(min(cycle))
                normalized = tuple(cycle[min_idx:] + cycle[:min_idx])
                if normalized not in rings:
                    rings.append(normalized)
            visited.add(node)
    
    return [list(r) for r in rings[:10]]  # Return first 10 rings
