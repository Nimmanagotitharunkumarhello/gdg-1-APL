import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function FootballDashboard() {
  const [ballPosition, setBallPosition] = useState({ x: 50, y: 50 });
  const [possession, setPossession] = useState(54);

  // Simulation loop
  useEffect(() => {
    const interval = setInterval(() => {
      setBallPosition({
        x: Math.max(10, Math.min(90, ballPosition.x + (Math.random() - 0.5) * 20)),
        y: Math.max(10, Math.min(90, ballPosition.y + (Math.random() - 0.5) * 20)),
      });
      setPossession(prev => Math.max(30, Math.min(70, prev + (Math.random() > 0.5 ? 1 : -1))));
    }, 3000);
    return () => clearInterval(interval);
  }, [ballPosition]);

  return (
    <div className="w-full h-full flex flex-col gap-4">
      <div className="flex justify-between items-center bg-secondary/50 p-4 rounded-lg">
        <div className="text-center">
          <div className="text-sm text-secondary-foreground font-mono">Possession</div>
          <div className="text-2xl font-bold text-primary">{possession}%</div>
        </div>
        <div className="text-center">
          <div className="text-sm text-secondary-foreground font-mono">Shots on Target</div>
          <div className="text-2xl font-bold">4 - 2</div>
        </div>
        <div className="text-center">
          <div className="text-sm text-secondary-foreground font-mono">Possession</div>
          <div className="text-2xl font-bold text-destructive">{100 - possession}%</div>
        </div>
      </div>

      <div className="flex-1 relative bg-green-900/20 border-2 border-green-500/30 rounded-xl overflow-hidden aspect-video">
        {/* Pitch markings */}
        <div className="absolute inset-0 border-[4px] border-white/20 m-4 rounded" />
        <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-white/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-[2px] border-white/20 rounded-full" />
        
        {/* Heatmap overlay (simulated with CSS radial gradients) */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(255,0,85,0.2)_0%,transparent_50%),radial-gradient(circle_at_70%_60%,rgba(0,217,255,0.2)_0%,transparent_50%)] mix-blend-screen" />

        {/* Ball marker */}
        <motion.div
          animate={{ left: `${ballPosition.x}%`, top: `${ballPosition.y}%` }}
          transition={{ type: 'spring', damping: 20, stiffness: 100 }}
          className="absolute w-4 h-4 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)] z-10 -ml-2 -mt-2"
        />

        {/* Player indicators */}
        <div className="absolute left-[20%] top-[30%] w-6 h-6 bg-primary rounded-full flex items-center justify-center text-[10px] font-bold text-primary-foreground shadow-lg">10</div>
        <div className="absolute left-[40%] top-[60%] w-6 h-6 bg-primary rounded-full flex items-center justify-center text-[10px] font-bold text-primary-foreground shadow-lg">8</div>
        <div className="absolute left-[70%] top-[40%] w-6 h-6 bg-destructive rounded-full flex items-center justify-center text-[10px] font-bold text-destructive-foreground shadow-lg">9</div>
      </div>
    </div>
  );
}
