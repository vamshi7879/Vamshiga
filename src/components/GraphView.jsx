import React, { useRef, useEffect, useState, useCallback } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { ZoomIn, ZoomOut, RotateCcw, Network } from 'lucide-react';

const GraphView = ({ graphData, graphType, onNodeClick, highlightedNode, searchTerm, riskThreshold }) => {
  const graphRef = useRef();
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const [showReduced, setShowReduced] = useState(false);

  useEffect(() => {
    const updateDimensions = () => {
      const container = graphRef.current?.parentElement;
      if (container) {
        setDimensions({
          width: container.clientWidth,
          height: container.clientHeight
        });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const getNodeColor = (node) => {
    if (highlightedNode === node.id) {
      return '#10b981'; // green for highlighted
    }
    
    if (graphType === 'fan') {
      const fanRatio = node.fanIn / (node.fanIn + node.fanOut + 1);
      if (fanRatio > 0.6) return '#3b82f6'; // blue for high fan-in
      if (fanRatio < 0.4) return '#ef4444'; // red for high fan-out
      return '#6b7280'; // gray for normal
    } else {
      // Transaction & Risk graph
      if (node.risk > 80) return '#dc2626'; // red for high risk
      if (node.risk > 50) return '#f59e0b'; // orange for medium risk
      return '#10b981'; // green for low risk
    }
  };

  const getNodeSize = (node) => {
    if (graphType === 'fan') {
      return Math.sqrt(node.importance) * 2 + 5;
    } else {
      return Math.sqrt(node.importance) * 2 + 5;
    }
  };

  const getLinkColor = (link) => {
    // Highlight links connected to highlighted node
    if (highlightedNode) {
      const sourceId = typeof link.source === 'object' ? link.source.id : link.source;
      const targetId = typeof link.target === 'object' ? link.target.id : link.target;
      if (sourceId === highlightedNode || targetId === highlightedNode) {
        return '#10b981'; // green for highlighted connections
      }
      return '#e5e7eb'; // gray for non-highlighted
    }
    
    if (graphType === 'transaction') {
      if (link.risk > 80) return '#dc2626'; // red for high risk
      if (link.risk > 50) return '#f59e0b'; // orange for medium risk
      return '#10b981'; // green for low risk
    } else {
      return '#94a3b8'; // gray for fan graph
    }
  };

  const getLinkWidth = (link) => {
    // Make highlighted links thicker
    if (highlightedNode) {
      const sourceId = typeof link.source === 'object' ? link.source.id : link.source;
      const targetId = typeof link.target === 'object' ? link.target.id : link.target;
      if (sourceId === highlightedNode || targetId === highlightedNode) {
        const baseWidth = graphType === 'transaction' 
          ? Math.sqrt(link.value || 1) * 0.5 + 2
          : Math.sqrt(link.value || 1) * 0.3 + 1;
        return baseWidth * 2;
      }
      return 0.5; // Make non-highlighted links thinner but still visible
    }
    
    if (graphType === 'transaction') {
      // Transaction links should be visible based on volume
      return Math.sqrt(link.value || 1) * 0.5 + 1.5;
    } else {
      return Math.sqrt(link.value || 1) * 0.3 + 1;
    }
  };

  const handleNodeClick = useCallback((node) => {
    onNodeClick(node.id);
  }, [onNodeClick]);

  const handleZoomIn = () => {
    if (graphRef.current) {
      graphRef.current.zoom(1.5, 400);
    }
  };

  const handleZoomOut = () => {
    if (graphRef.current) {
      graphRef.current.zoom(0.67, 400);
    }
  };

  const handleReset = () => {
    if (graphRef.current) {
      graphRef.current.zoomToFit(400);
    }
  };

  // Filter nodes based on search and risk threshold
  const filteredData = React.useMemo(() => {
    let filteredNodes = graphData.nodes;
    let filteredLinks = graphData.links;
    
    // Filter by search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filteredNodes = filteredNodes.filter(node =>
      node.label.toLowerCase().includes(term)
      );
      const nodeIds = new Set(filteredNodes.map(n => n.id));
      filteredLinks = filteredLinks.filter(link => {
        const sourceId = link.sourceId || (typeof link.source === 'object' ? link.source.id : link.source);
        const targetId = link.targetId || (typeof link.target === 'object' ? link.target.id : link.target);
        return nodeIds.has(sourceId) && nodeIds.has(targetId);
      });
    }
    
    // Filter by risk threshold
    if (riskThreshold > 0) {
      filteredNodes = filteredNodes.filter(node => node.risk >= riskThreshold);
      const nodeIds = new Set(filteredNodes.map(n => n.id));
      filteredLinks = filteredLinks.filter(link => {
        const sourceId = link.sourceId || (typeof link.source === 'object' ? link.source.id : link.source);
        const targetId = link.targetId || (typeof link.target === 'object' ? link.target.id : link.target);
        return nodeIds.has(sourceId) && nodeIds.has(targetId);
      });
    }
    
    // Ensure links reference node IDs (strings) that match filtered nodes
    const processedLinks = filteredLinks.map(link => {
      const sourceId = link.sourceId || (typeof link.source === 'object' ? link.source.id : link.source);
      const targetId = link.targetId || (typeof link.target === 'object' ? link.target.id : link.target);
      
      // Return link with string IDs that force graph will resolve
      return {
        ...link,
        source: sourceId,
        target: targetId
      };
    });
    
    return { nodes: filteredNodes, links: processedLinks };
  }, [graphData, searchTerm, riskThreshold]);

  // Reduced view - cluster nodes
  const reducedData = React.useMemo(() => {
    if (!showReduced) return filteredData;
    
    // Simple clustering: group nodes by risk level
    const clusters = new Map();
    filteredData.nodes.forEach(node => {
      const clusterKey = Math.floor(node.risk / 20) * 20;
      if (!clusters.has(clusterKey)) {
        clusters.set(clusterKey, {
          id: `cluster-${clusterKey}`,
          label: `Risk ${clusterKey}-${clusterKey + 20}`,
          nodes: [],
          risk: clusterKey + 10,
          importance: 0
        });
      }
      clusters.get(clusterKey).nodes.push(node);
      clusters.get(clusterKey).importance += node.importance;
    });

    const clusterNodes = Array.from(clusters.values());
    const clusterLinks = [];

    // Create links between clusters
    filteredData.links.forEach(link => {
      const sourceNode = filteredData.nodes.find(n => 
        (n.id === link.source.id || n.id === link.source)
      );
      const targetNode = filteredData.nodes.find(n => 
        (n.id === link.target.id || n.id === link.target)
      );
      
      if (sourceNode && targetNode) {
        const sourceCluster = Math.floor(sourceNode.risk / 20) * 20;
        const targetCluster = Math.floor(targetNode.risk / 20) * 20;
        
        if (sourceCluster !== targetCluster) {
          const existingLink = clusterLinks.find(l =>
            l.source === `cluster-${sourceCluster}` &&
            l.target === `cluster-${targetCluster}`
          );
          
          if (existingLink) {
            existingLink.value += link.value || 1;
          } else {
            clusterLinks.push({
              source: `cluster-${sourceCluster}`,
              target: `cluster-${targetCluster}`,
              value: link.value || 1,
              risk: (sourceNode.risk + targetNode.risk) / 2
            });
          }
        }
      }
    });

    return { nodes: clusterNodes, links: clusterLinks };
  }, [filteredData, showReduced]);

  const displayData = showReduced ? reducedData : filteredData;

  return (
    <div className="relative w-full h-full bg-white/90 backdrop-blur-md rounded-lg border-2 border-yellow-400/50 overflow-hidden shadow-2xl">
      <div className="absolute top-4 right-4 z-10 flex gap-2">
        <button
          onClick={handleZoomIn}
          className="bg-gray-800/80 backdrop-blur-sm border border-yellow-400/50 p-2 rounded shadow-lg hover:bg-yellow-400/20 hover:border-yellow-400 transition-all text-yellow-400"
          title="Zoom In"
        >
          <ZoomIn className="h-4 w-4" />
        </button>
        <button
          onClick={handleZoomOut}
          className="bg-gray-800/80 backdrop-blur-sm border border-yellow-400/50 p-2 rounded shadow-lg hover:bg-yellow-400/20 hover:border-yellow-400 transition-all text-yellow-400"
          title="Zoom Out"
        >
          <ZoomOut className="h-4 w-4" />
        </button>
        <button
          onClick={handleReset}
          className="bg-gray-800/80 backdrop-blur-sm border border-yellow-400/50 p-2 rounded shadow-lg hover:bg-yellow-400/20 hover:border-yellow-400 transition-all text-yellow-400"
          title="Reset View"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
        <button
          onClick={() => setShowReduced(!showReduced)}
          className={`p-2 rounded shadow-lg border transition-all ${
            showReduced 
              ? 'bg-yellow-400/30 border-yellow-400 text-yellow-400' 
              : 'bg-gray-800/80 backdrop-blur-sm border-yellow-400/50 text-yellow-400 hover:bg-yellow-400/20 hover:border-yellow-400'
          }`}
          title="Toggle Reduced View"
        >
          <Network className="h-4 w-4" />
        </button>
      </div>

      {displayData.nodes.length > 0 ? (
        <ForceGraph2D
          ref={graphRef}
          graphData={displayData}
          nodeLabel={(node) => `
            <div style="background: white; padding: 8px; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.2);">
              <strong>${node.label}</strong><br/>
              ${graphType === 'fan' ? `Fan-In: ${node.fanIn}<br/>Fan-Out: ${node.fanOut}` : ''}
              Risk: ${node.risk?.toFixed(1)}%<br/>
              Importance: ${node.importance?.toFixed(1)}
            </div>
          `}
          nodeColor={getNodeColor}
          nodeVal={getNodeSize}
          linkColor={getLinkColor}
          linkWidth={getLinkWidth}
          linkDirectionalArrowLength={8}
          linkDirectionalArrowRelPos={1}
          linkDirectionalParticles={2}
          linkDirectionalParticleSpeed={0.01}
          linkCurvature={0.1}
          // Force-directed layout parameters to prevent clumping
          linkDistance={(link) => {
            // Base distance on node importance and link value
            const baseDistance = 80;
            const nodeSizeFactor = Math.max(
              getNodeSize(typeof link.source === 'object' ? link.source : displayData.nodes.find(n => n.id === link.source)),
              getNodeSize(typeof link.target === 'object' ? link.target : displayData.nodes.find(n => n.id === link.target))
            );
            const valueFactor = link.value ? Math.log(link.value + 1) * 10 : 0;
            return baseDistance + nodeSizeFactor * 2 + valueFactor;
          }}
          linkStrength={0.5}
          nodeRepulsion={(node) => {
            // Stronger repulsion for larger nodes to prevent clumping
            const size = getNodeSize(node);
            return (size + 10) * 50;
          }}
          d3AlphaDecay={0.0228}
          d3VelocityDecay={0.4}
          onNodeClick={handleNodeClick}
          nodeCanvasObjectMode={() => 'after'}
          nodeCanvasObject={(node, ctx, globalScale) => {
            const label = node.label;
            const fontSize = 12 / globalScale;
            ctx.font = `${fontSize}px Sans-Serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#333';
            ctx.fillText(label, node.x, node.y + (getNodeSize(node) + 5) / globalScale);
          }}
          linkCanvasObjectMode={() => 'after'}
          linkCanvasObject={(link, ctx, globalScale) => {
            // Draw link label for transaction graph
            if (graphType === 'transaction' && link.value) {
              const source = typeof link.source === 'object' ? link.source : displayData.nodes.find(n => n.id === link.source);
              const target = typeof link.target === 'object' ? link.target : displayData.nodes.find(n => n.id === link.target);
              
              if (source && target) {
                const midX = (source.x + target.x) / 2;
                const midY = (source.y + target.y) / 2;
                const fontSize = 10 / globalScale;
                ctx.font = `${fontSize}px Sans-Serif`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillStyle = '#666';
                ctx.fillText(`$${link.value.toFixed(0)}`, midX, midY);
              }
            }
          }}
          width={dimensions.width}
          height={dimensions.height}
          cooldownTicks={200}
          onEngineStop={() => {
            if (graphRef.current) {
              graphRef.current.zoomToFit(400, 50);
            }
          }}
        />
      ) : (
        <div className="flex items-center justify-center h-full text-gray-400">
          <div className="text-center">
            <Network className="h-16 w-16 mx-auto mb-4 opacity-50" />
            <p>No graph data available</p>
            <p className="text-sm">Upload a CSV file to visualize</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default GraphView;

