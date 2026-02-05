"use client";

import React, { useEffect, useState } from 'react';
import { Plane } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MapDisplayProps {
  lat: number;
  lng: number;
  heading: number;
}

export default function MapDisplay({ lat, lng, heading }: MapDisplayProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Simulate loading for the map interface
    const timer = setTimeout(() => setIsLoaded(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-[400px] md:h-full rounded-2xl overflow-hidden shadow-xl border-4 border-white">
      {/* Background Simulation Layer - In a real app, this would be Vis.GL Google Map */}
      <div 
        className="absolute inset-0 bg-[#aadaff] transition-opacity duration-1000"
        style={{ 
          backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          opacity: isLoaded ? 1 : 0.5
        }}
      />
      
      {/* Grid Overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{
          backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
          backgroundSize: '100px 100px'
        }}
      />

      {/* Map Content Simulation */}
      <div className="absolute inset-0 flex items-center justify-center">
        {!isLoaded ? (
          <div className="text-primary-foreground animate-pulse text-lg font-bold">
            CONNECTING TO RADAR...
          </div>
        ) : (
          <div className="relative">
            {/* Plane Icon */}
            <div 
              className="relative z-10 p-3 bg-white rounded-full shadow-2xl transition-transform duration-500 ease-out border-2 border-primary"
              style={{ transform: `rotate(${heading - 45}deg)` }}
            >
              <Plane className="w-12 h-12 text-primary fill-primary/20" />
            </div>
            
            {/* Radar Rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-primary/20 rounded-full animate-ping" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-2 border-primary/10 rounded-full animate-pulse" />
          </div>
        )}
      </div>

      {/* Map Constraints Notice */}
      <div className="absolute top-4 left-4 glass-morphism px-3 py-1 rounded-full text-xs font-bold text-primary-foreground flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        LIVE RADAR FEED (LOCKED)
      </div>

      <div className="absolute bottom-4 left-4 right-4 glass-morphism p-3 rounded-lg text-xs text-center">
        <p className="font-mono text-primary-foreground">
          LAT: {lat.toFixed(4)} | LNG: {lng.toFixed(4)} | ALT: 35,000FT | SPD: 540KTS
        </p>
      </div>
    </div>
  );
}