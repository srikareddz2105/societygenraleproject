import { useRef, useEffect, useState, useMemo } from 'react';
import ForceGraph2D from 'react-force-graph-2d';

interface ThreatTopologyProps {
  customData?: any[];
}

export default function ThreatTopology({ customData }: ThreatTopologyProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 400 });

  useEffect(() => {
    if (containerRef.current) {
      setDimensions({
        width: containerRef.current.clientWidth,
        height: containerRef.current.clientHeight
      });
    }
    const handleResize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight
        });
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const graphData = useMemo(() => {
    if (customData && customData.length > 0) {
      const nodesMap = new Map();
      const links: any[] = [];
      nodesMap.set('External Attacker', { id: 'External Attacker', group: 'external', size: 10, color: '#ef4444' });

      // Limit to 20 nodes for visual clarity
      customData.slice(0, 20).forEach((row: any) => {
          const excNode = `EXT-${row.id} (${row.risk_level})`;
          const sysNode = row.system_impacted || 'Unknown System';
          
          if (!nodesMap.has(sysNode)) nodesMap.set(sysNode, { id: sysNode, group: 'system', size: 8, color: '#f59e0b' });
          if (!nodesMap.has(excNode)) nodesMap.set(excNode, { id: excNode, group: 'exception', size: 5, color: '#c084fc' });
          
          links.push({ source: 'External Attacker', target: excNode, color: 'rgba(239, 68, 68, 0.4)' });
          links.push({ source: excNode, target: sysNode, color: row.risk_level === 'CRITICAL' ? 'rgba(239, 68, 68, 0.8)' : 'rgba(192, 132, 252, 0.4)' });
      });

      return { nodes: Array.from(nodesMap.values()), links };
    }

    const nodes = [
      { id: 'Attacker (External)', group: 'external', size: 10, color: '#ef4444' }, // Red
      { id: 'Public Internet', group: 'external', size: 8, color: '#3b82f6' }, // Blue
      
      { id: 'VPN Gateway', group: 'system', size: 6, color: '#94a3b8' }, // Slate
      { id: 'Corp Laptop', group: 'system', size: 6, color: '#94a3b8' },
      { id: 'Prod-DB-01', group: 'system', size: 8, color: '#f59e0b' }, // Amber
      { id: 'Auth Service', group: 'system', size: 7, color: '#10b981' }, // Green
      
      { id: 'EXT-592 (Firewall Bypass)', group: 'exception', size: 5, color: '#c084fc' }, // Purple
      { id: 'EXT-114 (No MFA)', group: 'exception', size: 5, color: '#c084fc' },
      { id: 'EXT-441 (Local Admin)', group: 'exception', size: 5, color: '#c084fc' },
      
      { id: 'Data Exfiltration Risk', group: 'risk', size: 12, color: '#ef4444' },
      { id: 'Lateral Movement Risk', group: 'risk', size: 12, color: '#ef4444' }
    ];

    const links = [
      { source: 'Attacker (External)', target: 'Public Internet', color: 'rgba(239, 68, 68, 0.4)' },
      { source: 'Public Internet', target: 'VPN Gateway', color: 'rgba(59, 130, 246, 0.4)' },
      { source: 'Public Internet', target: 'Corp Laptop', color: 'rgba(59, 130, 246, 0.4)' },
      
      { source: 'VPN Gateway', target: 'EXT-114 (No MFA)', color: 'rgba(192, 132, 252, 0.4)' },
      { source: 'EXT-114 (No MFA)', target: 'Auth Service', color: 'rgba(239, 68, 68, 0.8)' },
      
      { source: 'Corp Laptop', target: 'EXT-441 (Local Admin)', color: 'rgba(192, 132, 252, 0.4)' },
      { source: 'EXT-441 (Local Admin)', target: 'Lateral Movement Risk', color: 'rgba(239, 68, 68, 0.8)' },
      
      { source: 'Auth Service', target: 'EXT-592 (Firewall Bypass)', color: 'rgba(192, 132, 252, 0.4)' },
      { source: 'EXT-592 (Firewall Bypass)', target: 'Prod-DB-01', color: 'rgba(239, 68, 68, 0.8)' },
      
      { source: 'Prod-DB-01', target: 'Data Exfiltration Risk', color: 'rgba(239, 68, 68, 0.8)' },
      { source: 'Lateral Movement Risk', target: 'Auth Service', color: 'rgba(239, 68, 68, 0.4)' }
    ];

    return { nodes, links };
  }, [customData]);

  return (
    <div ref={containerRef} className="w-full h-full min-h-[400px] rounded-lg overflow-hidden bg-transparent border border-border">
      <ForceGraph2D
        width={dimensions.width}
        height={dimensions.height}
        graphData={graphData}
        nodeLabel="id"
        nodeColor="color"
        nodeRelSize={6}
        nodeVal="size"
        linkColor="color"
        linkWidth={2}
        linkDirectionalParticles={3}
        linkDirectionalParticleWidth={2}
        linkDirectionalParticleSpeed={0.005}
        d3VelocityDecay={0.2}
        backgroundColor="rgba(0,0,0,0)"
      />
    </div>
  );
}
