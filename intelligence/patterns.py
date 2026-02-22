"""Detection of laundering patterns such as peel chain, fan-out, loops, etc."""

from collections import defaultdict
import datetime


def detect_peel_chain(transactions):
    """Identify sequences where amount decreases over consecutive hops."""
    chains = []
    # simplistic: sort by timestamp if available
    txs = sorted(transactions, key=lambda t: t.get('timestamp', ''))
    for i in range(len(txs) - 1):
        a = float(txs[i].get('amount', 0))
        b = float(txs[i+1].get('amount', 0))
        if b < a:
            chains.append((txs[i], txs[i+1]))
    return chains


def detect_fan_out(transactions, threshold=3):
    """Flag wallets which suddenly send to many addresses in a short span."""
    out_counts = defaultdict(int)
    for tx in transactions:
        src = tx.get('source')
        out_counts[src] += 1
    return [wallet for wallet, count in out_counts.items() if count >= threshold]


def detect_looping(transactions):
    """Find simple cycles (A -> B -> A)."""
    edges = set()
    loops = []
    for tx in transactions:
        edges.add((tx.get('source'), tx.get('target')))
    for src, dst in list(edges):
        if (dst, src) in edges:
            loops.append((src, dst))
    return loops


def detect_rapid_transfers(transactions, seconds_threshold=60):
    """Transactions happening in very short time difference."""
    rapid = []
    txs = sorted(transactions, key=lambda t: t.get('timestamp', ''))
    last_ts = None
    for tx in txs:
        ts = tx.get('timestamp')
        if ts is None:
            continue
        try:
            ts_dt = datetime.datetime.fromisoformat(ts)
        except Exception:
            continue
        if last_ts and (ts_dt - last_ts).total_seconds() < seconds_threshold:
            rapid.append(tx)
        last_ts = ts_dt
    return rapid


def detect_patterns(transactions):
    return {
        'peel_chain': detect_peel_chain(transactions),
        'fan_out': detect_fan_out(transactions),
        'looping': detect_looping(transactions),
        'rapid_transfers': detect_rapid_transfers(transactions)
    }
