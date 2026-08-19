import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Activity, Compass, Wind } from 'lucide-react';

interface Point {
  x: number;
  y: number;
  speed: number;
  cluster: number;
}

export const TrajectoryVisualizer: React.FC = () => {
  const [activeDataset, setActiveDataset] = useState<'arctic-fox' | 'cyclone'>('arctic-fox');
  const [isRunning, setIsRunning] = useState(true);
  const [activeCluster, setActiveCluster] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameRef = useRef<number>(0);
  const tickRef = useRef<number>(0);

  // Generate dynamic simulation paths based on chosen dataset
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    const height = (canvas.height = 320);

    const clusterColors = [
      '#06b6d4', // Cyan: Foraging / Rapid Intensification
      '#10b981', // Emerald: Resting / Low Speed
      '#a855f7', // Violet: Direct Migration / Eye Wall
      '#f59e0b', // Amber: Dispersal / Dissipation
    ];

    // Generate tracks
    const trackCount = activeDataset === 'arctic-fox' ? 6 : 4;
    const tracks: { points: Point[]; color: string; label: string; currentStep: number }[] = [];

    for (let t = 0; t < trackCount; t++) {
      const points: Point[] = [];
      let cx = width * (0.15 + 0.7 * (t / trackCount)) + (Math.random() - 0.5) * 40;
      let cy = height * (0.2 + 0.6 * Math.random());
      const clusterId = t % 4;

      const numPoints = 60;
      for (let p = 0; p < numPoints; p++) {
        const angle =
          activeDataset === 'arctic-fox'
            ? Math.sin(p * 0.15 + t) * 1.5 + (t % 2 === 0 ? 0.3 : -0.3)
            : p * 0.1 + (t * Math.PI) / 3; // Spiral/Curved cyclone motion
        const stepDist = activeDataset === 'arctic-fox' ? 5 + (p % 3) * 2 : 4 + p * 0.1;

        cx += Math.cos(angle) * stepDist;
        cy += Math.sin(angle) * stepDist * (activeDataset === 'cyclone' ? 0.6 : 0.8);

        // Keep in bounds
        if (cx < 20) cx = 20;
        if (cx > width - 20) cx = width - 20;
        if (cy < 20) cy = 20;
        if (cy > height - 20) cy = height - 20;

        points.push({
          x: cx,
          y: cy,
          speed: Math.random() * 4 + 1,
          cluster: clusterId,
        });
      }

      tracks.push({
        points,
        color: clusterColors[clusterId],
        label:
          activeDataset === 'arctic-fox'
            ? `Fox #${t + 1} (${['Foraging', 'Resting', 'Migration', 'Dispersal'][clusterId]})`
            : `Track #${t + 1} (${['Cat 1', 'Cat 3', 'Cat 5', 'Depression'][clusterId]})`,
        currentStep: Math.floor(Math.random() * 20),
      });
    }

    const render = () => {
      ctx.fillStyle = 'rgba(9, 13, 22, 0.35)';
      ctx.fillRect(0, 0, width, height);

      // Draw subtle spatial grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw trajectory trails
      tracks.forEach((track, tIdx) => {
        const clusterId = tIdx % 4;
        const isMuted = activeCluster !== null && activeCluster !== clusterId;
        const alpha = isMuted ? 0.15 : 0.85;

        ctx.strokeStyle = track.color;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = isMuted ? 1 : 2;
        ctx.beginPath();

        const maxVisiblePoint = isRunning ? Math.min(track.currentStep, track.points.length - 1) : track.points.length - 1;

        for (let i = 0; i <= maxVisiblePoint; i++) {
          const pt = track.points[i];
          if (i === 0) {
            ctx.moveTo(pt.x, pt.y);
          } else {
            ctx.lineTo(pt.x, pt.y);
          }
        }
        ctx.stroke();

        // Draw points
        for (let i = 0; i <= maxVisiblePoint; i += 4) {
          const pt = track.points[i];
          ctx.fillStyle = track.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, isMuted ? 1.5 : 2.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw current lead agent head
        if (maxVisiblePoint > 0) {
          const head = track.points[maxVisiblePoint];
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(head.x, head.y, 4, 0, Math.PI * 2);
          ctx.fill();

          // Outer halo
          ctx.strokeStyle = track.color;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(head.x, head.y, 7, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.globalAlpha = 1.0;

        if (isRunning) {
          if (tickRef.current % 2 === 0) {
            track.currentStep = (track.currentStep + 1) % track.points.length;
          }
        }
      });

      tickRef.current++;
      frameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(frameRef.current);
    };
  }, [activeDataset, isRunning, activeCluster]);

  const clusterLegend =
    activeDataset === 'arctic-fox'
      ? [
          { name: 'Foraging Phase', color: '#06b6d4' },
          { name: 'Resting / Low Mobility', color: '#10b981' },
          { name: 'Direct Migration', color: '#a855f7' },
          { name: 'Den Exploration', color: '#f59e0b' },
        ]
      : [
          { name: 'Intensification Phase', color: '#06b6d4' },
          { name: 'Eye Wall Development', color: '#10b981' },
          { name: 'Peak Severity (Cat 4-5)', color: '#a855f7' },
          { name: 'Decay / Dissipation', color: '#f59e0b' },
        ];

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0c121e]/90 overflow-hidden shadow-2xl backdrop-blur-xl">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-800/80 bg-slate-900/50">
        <div className="flex items-center space-x-2.5">
          <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400">
            Interactive XAI Trajectory Simulator
          </span>
        </div>

        {/* Dataset Toggle */}
        <div className="flex items-center gap-1.5 bg-slate-950/70 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveDataset('arctic-fox')}
            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all ${
              activeDataset === 'arctic-fox'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-medium'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Arctic Fox Tracking</span>
          </button>
          <button
            onClick={() => setActiveDataset('cyclone')}
            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all ${
              activeDataset === 'cyclone'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-medium'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Wind className="w-3.5 h-3.5" />
            <span>Tropical Cyclones</span>
          </button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="relative w-full h-[280px] bg-[#090d16]">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Live HUD Overlay */}
        <div className="absolute top-3 left-4 pointer-events-none bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-800 text-[11px] font-mono text-slate-300 flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-cyan-400" />
          <span>Clustering: KMeans + Silhouette Validation</span>
        </div>

        {/* Play / Pause / Reset Controls */}
        <div className="absolute bottom-3 right-4 flex items-center gap-2 bg-slate-900/90 backdrop-blur-md p-1.5 rounded-xl border border-slate-800">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="p-1.5 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 rounded-lg transition-colors"
            title={isRunning ? 'Pause Simulation' : 'Play Simulation'}
          >
            {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            onClick={() => {
              setIsRunning(true);
              setActiveCluster(null);
            }}
            className="p-1.5 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 rounded-lg transition-colors"
            title="Reset Filters"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Cluster Legend / Filter */}
      <div className="px-5 py-3 bg-slate-950/60 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-slate-400 font-mono">Taxonomy Clusters:</span>
        <div className="flex flex-wrap items-center gap-2">
          {clusterLegend.map((item, idx) => (
            <button
              key={item.name}
              onClick={() => setActiveCluster(activeCluster === idx ? null : idx)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium border transition-all ${
                activeCluster === idx
                  ? 'border-cyan-400 bg-cyan-950/50 text-cyan-200 ring-1 ring-cyan-500/50'
                  : 'border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700'
              }`}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
              <span>{item.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
