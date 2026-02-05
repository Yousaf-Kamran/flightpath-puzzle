"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { MOCK_FLIGHTS, getQuestionsForFlight, Flight } from '@/lib/game-data';
import MapDisplay from '@/components/game/MapDisplay';
import QuestionPanel from '@/components/game/QuestionPanel';
import GuessForm from '@/components/game/GuessForm';
import ResultModal from '@/components/game/ResultModal';
import { Cloud, Plane, Info } from 'lucide-react';

export default function FlightPathGame() {
  const [currentFlight, setCurrentFlight] = useState<Flight | null>(null);
  const [askedIndices, setAskedIndices] = useState<Set<number>>(new Set());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [lastGuess, setLastGuess] = useState({ origin: '', destination: '' });
  const [isCorrect, setIsCorrect] = useState({ origin: false, destination: false });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize game
  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = () => {
    const randomFlight = MOCK_FLIGHTS[Math.floor(Math.random() * MOCK_FLIGHTS.length)];
    setCurrentFlight(randomFlight);
    setAskedIndices(new Set());
    setIsModalOpen(false);
    setLastGuess({ origin: '', destination: '' });
  };

  const questions = useMemo(() => {
    return currentFlight ? getQuestionsForFlight(currentFlight) : [];
  }, [currentFlight]);

  const handleAskQuestion = (index: number) => {
    setAskedIndices((prev) => new Set([...Array.from(prev), index]));
  };

  const handleSubmitGuess = (origin: string, destination: string) => {
    if (!currentFlight) return;
    
    setIsSubmitting(true);
    
    // Simulate API delay
    setTimeout(() => {
      const correctOrigin = 
        origin.toLowerCase() === currentFlight.originCity.toLowerCase() || 
        origin.toLowerCase() === currentFlight.origin.toLowerCase();
      
      const correctDest = 
        destination.toLowerCase() === currentFlight.destinationCity.toLowerCase() || 
        destination.toLowerCase() === currentFlight.destination.toLowerCase();

      setIsCorrect({ origin: correctOrigin, destination: correctDest });
      setLastGuess({ origin, destination });
      setIsSubmitting(false);
      setIsModalOpen(true);
    }, 1500);
  };

  if (!currentFlight) return null;

  return (
    <div className="min-h-screen flex flex-col items-center bg-background px-4 py-8">
      {/* Header */}
      <header className="w-full max-w-6xl flex flex-col items-center mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-secondary p-2 rounded-xl text-white shadow-lg">
            <Plane className="w-8 h-8" />
          </div>
          <h1 className="text-4xl font-black text-secondary tracking-tight">
            FlightPath <span className="text-primary">Puzzle</span>
          </h1>
        </div>
        <p className="text-muted-foreground font-medium flex items-center gap-2">
          <Cloud className="w-4 h-4" /> Identify the route of this live aircraft
        </p>
      </header>

      {/* Main Content Grid */}
      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1">
        
        {/* Left Column: Map */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="flex-1 min-h-[400px]">
            <MapDisplay 
              lat={currentFlight.lat} 
              lng={currentFlight.lng} 
              heading={currentFlight.heading} 
            />
          </div>
          
          {/* Instructions Desktop */}
          <div className="hidden lg:flex items-start gap-4 p-4 glass-morphism rounded-2xl border-none">
            <div className="p-2 bg-secondary/10 rounded-lg">
              <Info className="w-5 h-5 text-secondary" />
            </div>
            <div className="text-sm">
              <h3 className="font-bold text-secondary">HOW TO PLAY</h3>
              <p className="text-muted-foreground">
                Ask up to 5 strategic questions to reveal clues. Once you're confident, 
                submit the origin and destination city or airport code. Good luck!
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Game Controls */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <QuestionPanel 
            questions={questions} 
            askedIndices={askedIndices} 
            onAsk={handleAskQuestion} 
            maxQuestions={5}
          />
          
          <GuessForm 
            onSubmit={handleSubmitGuess} 
            isSubmitting={isSubmitting} 
          />
          
          {/* Stats Bar */}
          <div className="flex justify-between items-center p-4 glass-morphism rounded-2xl text-xs font-bold uppercase tracking-wider text-muted-foreground">
            <div className="flex flex-col">
              <span>Flight ID</span>
              <span className="text-secondary">{currentFlight.callsign}</span>
            </div>
            <div className="flex flex-col text-right">
              <span>Ground Speed</span>
              <span className="text-secondary">{currentFlight.speed} KTS</span>
            </div>
          </div>
        </div>
      </main>

      {/* Result Modal */}
      <ResultModal 
        isOpen={isModalOpen} 
        onClose={startNewGame} 
        flight={currentFlight}
        guess={lastGuess}
        isCorrectOrigin={isCorrect.origin}
        isCorrectDestination={isCorrect.destination}
      />

      <footer className="mt-12 py-6 text-muted-foreground text-sm opacity-60">
        &copy; {new Date().getFullYear()} FlightPath Puzzle. Real-time aviation geoguesser.
      </footer>
    </div>
  );
}