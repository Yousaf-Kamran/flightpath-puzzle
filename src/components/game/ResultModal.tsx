"use client";

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Flight } from '@/lib/game-data';
import { Trophy, XCircle, RefreshCw, PlaneTakeoff, PlaneLanding } from 'lucide-react';

interface ResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  flight: Flight;
  guess: { origin: string; destination: string };
  isCorrectOrigin: boolean;
  isCorrectDestination: boolean;
}

export default function ResultModal({ 
  isOpen, 
  onClose, 
  flight, 
  guess,
  isCorrectOrigin,
  isCorrectDestination
}: ResultModalProps) {
  const isWin = isCorrectOrigin && isCorrectDestination;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10 w-fit">
            {isWin ? (
              <Trophy className="w-12 h-12 text-yellow-500" />
            ) : (
              <XCircle className="w-12 h-12 text-destructive" />
            )}
          </div>
          <DialogTitle className="text-2xl text-center">
            {isWin ? "Perfect Landing!" : "Off Course!"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className={`p-4 rounded-xl border-2 ${isCorrectOrigin ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
              <div className="flex items-center gap-2 mb-1">
                <PlaneTakeoff className="w-4 h-4" />
                <span className="text-xs font-bold uppercase">Origin</span>
              </div>
              <p className="font-bold text-lg">{flight.originCity}</p>
              <p className="text-xs text-muted-foreground">You guessed: {guess.origin}</p>
            </div>

            <div className={`p-4 rounded-xl border-2 ${isCorrectDestination ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
              <div className="flex items-center gap-2 mb-1">
                <PlaneLanding className="w-4 h-4" />
                <span className="text-xs font-bold uppercase">Destination</span>
              </div>
              <p className="font-bold text-lg">{flight.destinationCity}</p>
              <p className="text-xs text-muted-foreground">You guessed: {guess.destination}</p>
            </div>
          </div>

          <div className="bg-muted/30 p-4 rounded-xl space-y-2">
            <h4 className="text-sm font-bold uppercase text-muted-foreground">Flight Details</h4>
            <div className="flex justify-between text-sm">
              <span>Airline:</span>
              <span className="font-medium">{flight.airline}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Aircraft:</span>
              <span className="font-medium">{flight.aircraftType}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Callsign:</span>
              <span className="font-medium">{flight.callsign}</span>
            </div>
          </div>
        </div>

        <DialogFooter className="sm:justify-center">
          <Button onClick={onClose} className="w-full bg-secondary hover:bg-secondary/90">
            <RefreshCw className="w-4 h-4 mr-2" />
            Next Flight
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}