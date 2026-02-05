
"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { getQuestionsForFlight, Flight, ClueQuestion } from '@/lib/game-data';
import { fetchLiveFlight } from '@/app/actions/flight';
import { fetchLocationContext } from '@/app/actions/location';
import MapDisplay from '@/components/game/MapDisplay';
import QuestionPanel from '@/components/game/QuestionPanel';
import GuessForm from '@/components/game/GuessForm';
import ResultModal from '@/components/game/ResultModal';
import { Cloud, Plane, Info, Loader2, MapPin, ShieldAlert } from 'lucide-react';

export default function FlightPathGame() {
  const [currentFlight, setCurrentFlight] = useState<Flight | null>(null);
  const [locationContext, setLocationContext] = useState<any>(null);
  const [askedIndices, setAskedIndices] = useState<Set<number>>(new Set());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [lastGuess, setLastGuess] = useState({ origin: '', destination: '' });
  const [isCorrect, setIsCorrect] = useState({ origin: false, destination: false });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize game
  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = async () => {
    setIsLoading(true);
    try {
      const flight = await fetchLiveFlight();
      setCurrentFlight(flight);
      
      // Fetch location context from SerpApi based on live coordinates
      const context = await fetchLocationContext(flight.lat, flight.lng);
      setLocationContext(context);
      
      setAskedIndices(new Set());
      setIsModalOpen(false);
      setLastGuess({ origin: '', destination: '' });
    } catch (error) {
      console.error("Game initialization error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const questions = useMemo(() => {
    if (!currentFlight) return [];
    const baseQuestions = getQuestionsForFlight(currentFlight);
    
    // Add a dynamic question if SerpApi returned data
    if (locationContext && locationContext.nearby && locationContext.nearby.length > 0) {
      const landmark = locationContext.nearby[0];
      const landmarkQuestion: ClueQuestion = {
        id: 'serp_landmark',
        text: `Based on SIGINT, which feature is currently visible below the aircraft?`,
        options: [landmark.name, 'The Great Sphinx', 'Eiffel Tower', 'Golden Gate Bridge'].sort(() => Math.random() - 0.5),
        answer: landmark.name
      };
      // Insert as the 3rd question for variety
      baseQuestions.splice(2, 0, landmarkQuestion);
    }
    
    return baseQuestions;
  }, [currentFlight, locationContext]);

  const handleAskQuestion = (index: number) => {
    setAskedIndices((prev) => new Set([...Array.from(prev), index]));
  };

  const handleSubmitGuess = (origin: string, destination: string) => {
    if (!currentFlight) return;
    
    setIsSubmitting(true);
    
    setTimeout(() => {
      const normalize = (s: string) => s.toLowerCase().trim();
      const correctOrigin = 
        normalize(origin) === normalize(currentFlight.originCity) || 
        normalize(origin) === normalize(currentFlight.origin) ||
        normalize(currentFlight.originCity).includes(normalize(origin));
      
      const correctDest = 
        normalize(destination) === normalize(currentFlight.destinationCity) || 
        normalize(destination) === normalize(currentFlight.destination) ||
        normalize(currentFlight.destinationCity).includes(normalize(destination));

      setIsCorrect({ origin: correctOrigin, destination: correctDest });
      setLastGuess({ origin, destination });
      setIsSubmitting(false);
      setIsModalOpen(true);
    }, 1500);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-12 h-12 text-primary animate-spin" />
          <h2 className="text-xl font-bold text-primary animate-pulse uppercase tracking-widest text-center px-4">
            Triangulating Position via SIGINT...
          </h2>
        </div>
      </div>
    );
  }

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
          <Cloud className="w-4 h-4" /> Real-time geoguesser using SerpApi Intelligence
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
          
          {/* Location Badge (SerpApi data) */}
          {locationContext && (
            <div className="flex items-center gap-3 p-4 bg-slate-900 text-white rounded-2xl border border-primary/30 shadow-2xl">
              <div className="p-2 bg-primary/20 rounded-lg">
                <ShieldAlert className="w-5 h-5 text-primary" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase text-primary/70 block">Intercepted Intel (SerpApi)</span>
                <span className="text-sm font-bold text-white tracking-wide uppercase">AIRCRAFT IS CURRENTLY OVER: {locationContext.placeName}</span>
              </div>
            </div>
          )}

          {/* Instructions Desktop */}
          <div className="hidden lg:flex items-start gap-4 p-4 glass-morphism rounded-2xl border-none">
            <div className="p-2 bg-secondary/10 rounded-lg">
              <Info className="w-5 h-5 text-secondary" />
            </div>
            <div className="text-sm">
              <h3 className="font-bold text-secondary uppercase tracking-tight">Mission Briefing</h3>
              <p className="text-muted-foreground">
                The Google Maps SDK has been disabled to ensure operational stealth. 
                Use the high-tech radar and SerpApi SIGINT reports to reveal clues about this live flight. 
                Deduce the flight's origin and destination from intercepted geographic intelligence.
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
              <span className="text-secondary font-mono">{currentFlight.callsign}</span>
            </div>
            <div className="flex flex-col text-right">
              <span>Intel Level</span>
              <span className="text-secondary">CLASS 5 - SERPAPI</span>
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

      <footer className="mt-12 py-6 text-muted-foreground text-sm opacity-60 text-center">
        &copy; {new Date().getFullYear()} FlightPath Puzzle. Powered by SerpApi Global Intelligence.
      </footer>
    </div>
  );
}
