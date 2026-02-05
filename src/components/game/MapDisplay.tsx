
"use client";

import React from 'react';
import { Plane, Target, Radio, Globe } from 'lucide-react';

interface MapDisplayProps {
  lat: number;
  lng: number;
  heading: number;
}

export default function MapDisplay({ lat, lng, heading }: MapDisplayProps) {
  return (
    <div className="relative w-full h-[400px] md:h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-slate-950 group">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-20" 
           style={{ 
             backgroundImage: `radial-gradient(circle at 2px 2px, #87CEEB 1px, transparent 0)`,
             backgroundSize: '40px 40px' 
           }} 
      />
      
      {/* Radar Scan Effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] bg-conic-gradient from-primary/20 via-transparent to-transparent animate-[spin_4s_linear_infinite]" 
           style={{ backgroundImage: 'conic-gradient(from 0deg, var(--primary) 0%, transparent 20%)' }} 
      />

      {/* Crosshair Overlay */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30">
        <div className="w-full h-px bg-primary" />
        <div className="h-full w-px bg-primary absolute" />
        <div className="w-64 h-64 border border-primary rounded-full" />
        <div className="w-32 h-32 border border-primary rounded-full" />
      </div>

      {/* Coordinate Grid Labels */}
      <div className="absolute top-0 left-0 w-full h-full p-4 pointer-events-none flex flex-col justify-between text-[10px] font-mono text-primary/60">
        <div className="flex justify-between">
          <span>0°N / 0°E</span>
          <span>90°N / 180°E</span>
        </div>
        <div className="flex justify-between">
          <span>90°S / 180°W</span>
          <span>0°S / 0°W</span>
        </div>
      </div>

      {/* Custom Plane/Target Marker (Centered for radar effect) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        <div className="relative">
          {/* Radar Rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-2 border-primary/40 rounded-full animate-ping" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-primary/20 rounded-full animate-pulse" />
          
          {/* Plane Icon */}
          <div 
            className="relative z-10 p-4 bg-slate-900/80 backdrop-blur-md rounded-full shadow-2xl transition-transform duration-700 ease-out border-2 border-primary flex items-center justify-center"
            style={{ transform: `rotate(${heading - 45}deg)` }}
          >
            <Plane className="w-12 h-12 text-primary fill-primary/20" />
          </div>
          
          {/* Identification Label */}
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap bg-primary/20 text-primary border border-primary/50 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest">
            Target Locked
          </div>
        </div>
      </div>

      {/* UI Overlays */}
      <div className="absolute top-4 left-4 flex flex-col gap-2 z-20">
        <div className="glass-morphism px-3 py-1.5 rounded-full text-[10px] font-black text-white flex items-center gap-2 shadow-sm border-white/20 border bg-slate-900/60">
          <Radio className="w-3 h-3 text-red-500 animate-pulse" />
          SIGINT FEED: ACTIVE
        </div>
        <div className="glass-morphism px-3 py-1.5 rounded-full text-[10px] font-black text-white flex items-center gap-2 shadow-sm border-white/20 border bg-slate-900/60">
          <Globe className="w-3 h-3 text-blue-400" />
          SERPAPI INTELLIGENCE: LINKED
        </div>
      </div>

      {/* Telemetry Display */}
      <div className="absolute bottom-4 left-4 right-4 glass-morphism p-4 rounded-xl z-20 border-white/20 border shadow-2xl bg-slate-900/80 backdrop-blur-lg">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-[10px] sm:text-xs text-primary">
          <div className="flex flex-col">
            <span className="opacity-60 text-[8px] uppercase">Latitude</span>
            <span className="font-bold text-white">{lat.toFixed(6)}</span>
          </div>
          <div className="flex flex-col">
            <span className="opacity-60 text-[8px] uppercase">Longitude</span>
            <span className="font-bold text-white">{lng.toFixed(6)}</span>
          </div>
          <div className="flex flex-col">
            <span className="opacity-60 text-[8px] uppercase">Telemetry</span>
            <span className="font-bold text-white">35,000 FT</span>
          </div>
          <div className="flex flex-col">
            <span className="opacity-60 text-[8px] uppercase">Status</span>
            <span className="font-bold text-green-400">TRACKING</span>
          </div>
        </div>
        
        {/* Progress Bar (Visual Flair) */}
        <div className="mt-3 w-full h-1 bg-primary/10 rounded-full overflow-hidden">
          <div className="h-full bg-primary w-2/3 animate-[pulse_2s_infinite]" />
        </div>
      </div>

      {/* Corner Accents */}
      <div className="absolute top-0 right-0 p-2 opacity-50">
        <Target className="w-12 h-12 text-primary rotate-45" />
      </div>
    </div>
  );
}
