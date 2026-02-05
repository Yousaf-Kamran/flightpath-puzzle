
"use client";

import React, { useState } from 'react';
import { Plane } from 'lucide-react';
import { APIProvider, Map, ControlPosition, MapControl } from '@vis.gl/react-google-maps';

interface MapDisplayProps {
  lat: number;
  lng: number;
  heading: number;
}

// NOTE: In a production app, this key should be in an environment variable
// Replace with your actual Google Maps API Key
const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

export default function MapDisplay({ lat, lng, heading }: MapDisplayProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative w-full h-[400px] md:h-full rounded-2xl overflow-hidden shadow-xl border-4 border-white group">
      <APIProvider apiKey={GOOGLE_MAPS_API_KEY} onLoad={() => setIsLoaded(true)}>
        <Map
          style={{ width: '100%', height: '100%' }}
          defaultCenter={{ lat, lng }}
          defaultZoom={6}
          gestureHandling={'greedy'}
          disableDefaultUI={true}
          mapId="flight_tracker_map"
          // Using terrain for a more aviation/geographic feel
          mapTypeId="terrain"
        >
          {/* Custom Plane Marker */}
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          >
            <div className="relative">
              {/* Radar Rings (Animation) */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-2 border-primary/40 rounded-full animate-ping" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-primary/20 rounded-full animate-pulse" />
              
              {/* Plane Icon */}
              <div 
                className="relative z-10 p-3 bg-white rounded-full shadow-2xl transition-transform duration-500 ease-out border-2 border-primary flex items-center justify-center"
                style={{ transform: `rotate(${heading - 45}deg)` }}
              >
                <Plane className="w-10 h-10 text-primary fill-primary/20" />
              </div>
            </div>
          </div>
        </Map>

        {/* UI Overlays */}
        {!isLoaded && (
          <div className="absolute inset-0 bg-slate-100 flex items-center justify-center z-20">
            <div className="text-primary animate-pulse text-lg font-bold tracking-widest">
              INITIALIZING GLOBAL RADAR...
            </div>
          </div>
        )}

        {/* Status Badge */}
        <div className="absolute top-4 left-4 glass-morphism px-3 py-1.5 rounded-full text-[10px] font-black text-secondary-foreground flex items-center gap-2 z-10 shadow-sm border-white/50 border">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          LIVE SATELLITE FEED (ENCRYPTED)
        </div>

        {/* Telemetry Display */}
        <div className="absolute bottom-4 left-4 right-4 glass-morphism p-3 rounded-xl z-10 border-white/50 border shadow-lg">
          <div className="flex justify-between items-center font-mono text-[10px] sm:text-xs text-secondary-foreground">
            <div className="flex gap-4">
              <span>LAT: <span className="font-bold">{lat.toFixed(4)}</span></span>
              <span>LNG: <span className="font-bold">{lng.toFixed(4)}</span></span>
            </div>
            <div className="hidden sm:block">
              ALT: <span className="font-bold text-primary">35,000FT</span> | SPD: <span className="font-bold text-primary">540KTS</span>
            </div>
            <div className="sm:hidden">
              ALT: <span className="font-bold">35K</span>
            </div>
          </div>
        </div>
      </APIProvider>
    </div>
  );
}
