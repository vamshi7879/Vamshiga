# Analytics Dashboard

A fully interactive dashboard web application for visualizing complex analytics and metrics from CSV data.

## Features

### CSV Upload
- Drag and drop or browse to upload CSV files
- Preview of first few rows
- Process & Visualize button to trigger analysis

### Graph Analytics
- **Fan-In / Fan-Out Dependency Graph**: Visualizes node dependencies with:
  - Node size representing importance
  - Edge thickness representing connection strength
  - Color coding: blue (high fan-in), red (high fan-out), gray (normal)
  - Interactive hover and click features
  
- **Transaction & Risk Graph**: Visualizes transactions between entities with:
  - Nodes representing entities
  - Edges representing transactions
  - Edge thickness representing transaction volume
  - Color coding representing risk levels
  
- **Reduced View**: Simplified graph view showing aggregated/clustered nodes for large datasets

### Metrics & KPI Dashboard
- Classification metrics: Accuracy, Precision, Recall, F1-Score
- Interactive confusion matrix with hover tooltips
- Additional KPIs: high-risk nodes, suspicious transactions, triggered alerts

### Alerts & Notifications
- Real-time alerts with timestamps
- Severity color coding: red (critical), orange (warning), blue (info)
- Clickable alerts that highlight relevant nodes/transactions in graphs

### Interactivity
- Filter by risk threshold
- Search for nodes
- Click nodes to highlight connections
- Zoom and pan controls
- Reset view functionality

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will open at `http://localhost:3000`

### Build

```bash
npm run build
```

## CSV Format

The application expects CSV files with the following structure:

- **Source/Target columns**: Columns named "source", "from", "sender", "node1" (or first column) for source nodes
- **Target columns**: Columns named "target", "to", "receiver", "node2" (or second column) for target nodes
- **Optional columns**: "volume", "amount", "value" for transaction volumes; "risk", "risk_level" for risk values

Example CSV:
```csv
source,target,volume,risk
NodeA,NodeB,100,45
NodeB,NodeC,200,75
NodeC,NodeA,150,30
```

## Technology Stack

- React 18
- Vite
- Tailwind CSS
- react-force-graph-2d
- PapaParse (CSV parsing)
- Lucide React (icons)

## Browser Support

Modern browsers with ES6+ support (Chrome, Firefox, Safari, Edge)





