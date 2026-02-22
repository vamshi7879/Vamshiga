import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from intelligence import scoring, tracing, rings, patterns

app = Flask(__name__)

# Enable CORS for frontend to communicate
CORS(app, resources={
    r"/*": {
        "origins": [
            "http://localhost:3000",
            "http://localhost:5173",
            "https://*.netlify.app"  # Allow all Netlify subdomains
        ],
        "methods": ["GET", "POST", "OPTIONS"],
        "allow_headers": ["Content-Type"]
    }
})

# simple in-memory storage for transactions
transactions = []

@app.route('/transactions', methods=['POST'])
def upload_transactions():
    global transactions
    transactions = request.json.get('transactions', [])
    return jsonify(message='Transactions stored', count=len(transactions))

@app.route('/risk_score', methods=['POST'])
def risk_score():
    data = request.json
    # Expect a list of wallets or a graph representation
    score = scoring.calculate_suspicion_score(data)
    metrics = scoring.degree_metrics(data)
    centrality = scoring.compute_centrality(data)
    return jsonify(score=score, metrics=metrics, centrality=centrality)

@app.route('/trace', methods=['GET'])
def trace():
    start = request.args.get('start')
    hops = int(request.args.get('hops', 3))
    path = tracing.trace_flow(transactions, start, hops)
    return jsonify(path=path)

@app.route('/rings', methods=['GET'])
def find_rings():
    clusters = rings.detect_rings(transactions)
    return jsonify(clusters=clusters)

@app.route('/patterns', methods=['GET'])
def find_patterns():
    detected = patterns.detect_patterns(transactions)
    return jsonify(detected)

if __name__ == '__main__':
    # Get debug mode from environment, default to False in production
    debug_mode = os.getenv('FLASK_DEBUG', 'False').lower() == 'true'
    port = int(os.getenv('PORT', 5000))
    app.run(debug=debug_mode, host='0.0.0.0', port=port)
