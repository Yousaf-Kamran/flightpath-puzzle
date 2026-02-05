"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Send, Navigation } from 'lucide-react';

interface GuessFormProps {
  onSubmit: (origin: string, destination: string) => void;
  isSubmitting: boolean;
}

export default function GuessForm({ onSubmit, isSubmitting }: GuessFormProps) {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (origin.trim() && destination.trim()) {
      onSubmit(origin.trim(), destination.trim());
    }
  };

  return (
    <Card className="glass-morphism border-none shadow-lg">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <Navigation className="w-5 h-5 text-secondary" />
          Final Guess
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-2">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <Label htmlFor="origin" className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-1">
              <MapPin className="w-3 h-3" /> Origin City/Airport
            </Label>
            <Input 
              id="origin" 
              placeholder="e.g., London or LHR" 
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="bg-white/50 border-none focus:ring-2 focus:ring-secondary"
              required
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="destination" className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-1">
              <MapPin className="w-3 h-3 rotate-180" /> Destination City/Airport
            </Label>
            <Input 
              id="destination" 
              placeholder="e.g., New York or JFK" 
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="bg-white/50 border-none focus:ring-2 focus:ring-secondary"
              required
            />
          </div>
          <Button 
            type="submit" 
            className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold py-6 text-lg group transition-all"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'ANALYZING...' : 'SUBMIT GUESS'}
            <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}