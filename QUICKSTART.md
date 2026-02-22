# Quick Start Guide

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:3000`

## Using the Dashboard

### Upload CSV File

1. Use the left sidebar to upload a CSV file:
   - Drag and drop a CSV file, or
   - Click "Browse Files" to select a file

2. The preview will show the first few rows of your CSV

3. Click "Process & Visualize" to analyze the data

### CSV Format Requirements

Your CSV should have columns for:
- **Source nodes**: Column named "source", "from", "sender", "node1", or the first column
- **Target nodes**: Column named "target", "to", "receiver", "node2", or the second column
- **Optional**: "volume", "amount", or "value" for transaction volumes
- **Optional**: "risk" or "risk_level" for risk values

Example:
```csv
source,target,volume,risk
NodeA,NodeB,150,45
NodeB,NodeC,200,75
```

### Viewing Graphs

- **Fan-In / Fan-Out Graph**: Shows dependency relationships
  - Blue nodes: High fan-in (many incoming connections)
  - Red nodes: High fan-out (many outgoing connections)
  - Gray nodes: Normal connections
  - Node size represents importance

- **Transaction & Risk Graph**: Shows transactions with risk levels
  - Green: Low risk
  - Orange: Medium risk
  - Red: High risk
  - Edge thickness represents transaction volume

### Interactive Features

- **Click nodes**: Highlights all connected edges
- **Hover nodes**: Shows detailed information tooltip
- **Search**: Use the search bar to find specific nodes
- **Risk Filter**: Use the slider to filter by risk threshold
- **Zoom Controls**: Use buttons in the top-right of the graph
- **Reduced View**: Click the network icon to see clustered/aggregated view

### Metrics Dashboard

View classification metrics and KPIs in the right sidebar:
- Accuracy, Precision, Recall, F1-Score
- Confusion Matrix (hover for details)
- High-risk nodes count
- Suspicious transactions count
- Triggered alerts count

### Alerts Panel

- View real-time alerts at the bottom of the right sidebar
- Click alerts to highlight relevant nodes in the graph
- Dismiss alerts by clicking the X button
- Color coding:
  - Red: Critical alerts
  - Orange: Warning alerts
  - Blue: Info alerts

## Sample Data

A sample CSV file (`sample-data.csv`) is included in the project root for testing.





