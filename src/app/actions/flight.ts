'use server';

import { Flight, MOCK_FLIGHTS } from '@/lib/game-data';

/**
 * Fetches a random live flight from the AviationStack API.
 * Falls back to mock data if the API key is missing or the request fails.
 */
export async function fetchLiveFlight(): Promise<Flight> {
  const API_KEY = process.env.AVIATION_STACK_API_KEY;
  
  if (!API_KEY) {
    console.warn('AVIATION_STACK_API_KEY is missing. Falling back to mock data.');
    // Add a slight delay to simulate network for consistent UX
    await new Promise(resolve => setTimeout(resolve, 800));
    return MOCK_FLIGHTS[Math.floor(Math.random() * MOCK_FLIGHTS.length)];
  }

  try {
    // We use http as the free tier of AviationStack often doesn't support https.
    // Since this is a server action, the request is secure from the client's perspective.
    const response = await fetch(
      `http://api.aviationstack.com/v1/flights?access_key=${API_KEY}&flight_status=active&limit=100`,
      { next: { revalidate: 60 } } // Cache for 1 minute
    );
    
    if (!response.ok) {
      throw new Error(`AviationStack API error: ${response.status}`);
    }
    
    const result = await response.json();
    
    if (!result.data || result.data.length === 0) {
      return MOCK_FLIGHTS[Math.floor(Math.random() * MOCK_FLIGHTS.length)];
    }

    // Filter for flights that have live tracking data (latitude/longitude)
    // Note: Live data is typically a paid feature on AviationStack.
    const flightsWithLive = result.data.filter((f: any) => 
      f.live && f.live.latitude !== null && f.live.longitude !== null
    );
    
    // Pick a flight: prefer live tracked ones, but fallback to any active flight if none found
    const flightData = flightsWithLive.length > 0 
      ? flightsWithLive[Math.floor(Math.random() * flightsWithLive.length)]
      : result.data[Math.floor(Math.random() * result.data.length)];

    return {
      id: flightData.flight.icao || flightData.flight.iata || Math.random().toString(),
      callsign: flightData.flight.icao || flightData.flight.iata || 'LIVE-FLIGHT',
      lat: flightData.live?.latitude || 40.7128 + (Math.random() - 0.5) * 10, // Default near NYC if no live data
      lng: flightData.live?.longitude || -74.0060 + (Math.random() - 0.5) * 10,
      origin: flightData.departure.iata || 'UNK',
      originCity: flightData.departure.airport || 'Unknown Origin',
      originCountry: 'Unknown',
      destination: flightData.arrival.iata || 'UNK',
      destinationCity: flightData.arrival.airport || 'Unknown Destination',
      destinationCountry: 'Unknown',
      airline: flightData.airline.name || 'Unknown Airline',
      altitude: flightData.live?.altitude || 35000,
      speed: flightData.live?.speed_horizontal || 500,
      aircraftType: flightData.aircraft?.iata || 'Commercial Jet',
      heading: flightData.live?.direction || 90,
    };
  } catch (error) {
    console.error('Error fetching live flight data:', error);
    return MOCK_FLIGHTS[Math.floor(Math.random() * MOCK_FLIGHTS.length)];
  }
}
