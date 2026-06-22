import React, { useRef, useEffect, useState } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTheme } from 'next-themes';

interface GraphViewProps {
  notes?: { id: string; title: string; group?: string }[];
  folders?: { id: string; name: string }[];
}

const GraphView: React.FC<GraphViewProps> = ({ notes = [], folders = [] }) => {
  const fgRef = useRef();
  const { theme } = useTheme();
  
  // Create mock graph data if none provided
  const [graphData, setGraphData] = useState({ nodes: [], links: [] });

  useEffect(() => {
    // Basic mock data setup if empty
    const mockNodes = [
      { id: 'math', name: 'Mathematics', val: 2, group: 'folder', color: '#8b5cf6' },
      { id: 'physics', name: 'Physics', val: 2, group: 'folder', color: '#ec4899' },
      { id: 'cs', name: 'Computer Science', val: 2, group: 'folder', color: '#10b981' },
      { id: 'n1', name: 'Algebra Notes', val: 1, group: 'note', color: '#c4b5fd' },
      { id: 'n2', name: 'Calculus', val: 1, group: 'note', color: '#c4b5fd' },
      { id: 'n3', name: 'Quantum Mechanics', val: 1, group: 'note', color: '#fbcfe8' },
      { id: 'n4', name: 'Thermodynamics', val: 1, group: 'note', color: '#fbcfe8' },
      { id: 'n5', name: 'Data Structures', val: 1, group: 'note', color: '#6ee7b7' },
      { id: 'n6', name: 'Algorithms', val: 1, group: 'note', color: '#6ee7b7' },
    ];

    const mockLinks = [
      { source: 'math', target: 'n1' },
      { source: 'math', target: 'n2' },
      { source: 'physics', target: 'n3' },
      { source: 'physics', target: 'n4' },
      { source: 'cs', target: 'n5' },
      { source: 'cs', target: 'n6' },
      { source: 'math', target: 'physics' }, // Interdisciplinary
      { source: 'cs', target: 'math' }, // Interdisciplinary
    ];

    setGraphData({ nodes: mockNodes, links: mockLinks });
  }, []);

  useEffect(() => {
    // Add small delay to ensure container is ready
    setTimeout(() => {
      if (fgRef.current) {
        // @ts-expect-error: d3Force might not be fully typed
        fgRef.current.d3Force('charge').strength(-200);
        // @ts-expect-error: zoomToFit might not be fully typed
        fgRef.current.zoomToFit(400);
      }
    }, 100);
  }, [graphData]);

  // Make graph responsive to container width
  const [dimensions, setDimensions] = useState({ width: 800, height: 400 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight
        });
      }
    };
    
    handleResize(); // Initial measurement
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <Card className="shadow-lg h-[400px] flex flex-col overflow-hidden relative border-primary/20 bg-background/50 backdrop-blur">
      <CardHeader className="pb-2 absolute top-0 left-0 z-10 w-full pointer-events-none">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          🕸️ Knowledge Graph
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0 flex-1 relative cursor-grab active:cursor-grabbing h-full" ref={containerRef}>
        {dimensions.width > 0 && (
          <ForceGraph2D
            ref={fgRef}
            graphData={graphData}
            width={dimensions.width}
            height={dimensions.height}
            nodeLabel="name"
            nodeColor="color"
            nodeRelSize={6}
            linkColor={() => theme === 'dark' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)'}
            linkWidth={1.5}
            backgroundColor="transparent"
          />
        )}
      </CardContent>
    </Card>
  );
};

export default GraphView;
