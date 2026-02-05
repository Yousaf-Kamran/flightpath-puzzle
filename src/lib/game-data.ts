export interface Flight {
  id: string;
  callsign: string;
  lat: number;
  lng: number;
  origin: string;
  originCity: string;
  originCountry: string;
  destination: string;
  destinationCity: string;
  destinationCountry: string;
  airline: string;
  altitude: number;
  speed: number;
  aircraftType: string;
  heading: number;
}

export interface ClueQuestion {
  id: string;
  text: string;
  options: string[];
  answer: string;
}

export const MOCK_FLIGHTS: Flight[] = [
  {
    id: '1',
    callsign: 'UAL901',
    lat: 48.8566,
    lng: 2.3522, // Somewhere near Paris
    origin: 'SFO',
    originCity: 'San Francisco',
    originCountry: 'United States',
    destination: 'CDG',
    destinationCity: 'Paris',
    destinationCountry: 'France',
    airline: 'United Airlines',
    altitude: 35000,
    speed: 540,
    aircraftType: 'Boeing 777-200ER',
    heading: 95,
  },
  {
    id: '2',
    callsign: 'BAW268',
    lat: 34.0522,
    lng: -118.2437, // Near LA
    origin: 'LHR',
    originCity: 'London',
    originCountry: 'United Kingdom',
    destination: 'LAX',
    destinationCity: 'Los Angeles',
    destinationCountry: 'United States',
    airline: 'British Airways',
    altitude: 38000,
    speed: 510,
    aircraftType: 'Airbus A350-1000',
    heading: 260,
  },
  {
    id: '3',
    callsign: 'QFA12',
    lat: -33.8688,
    lng: 151.2093, // Sydney
    origin: 'JFK',
    originCity: 'New York',
    originCountry: 'United States',
    destination: 'SYD',
    destinationCity: 'Sydney',
    destinationCountry: 'Australia',
    airline: 'Qantas',
    altitude: 33000,
    speed: 560,
    aircraftType: 'Boeing 787-9',
    heading: 210,
  },
  {
    id: '4',
    callsign: 'DLH452',
    lat: 51.1657,
    lng: 10.4515, // Central Germany
    origin: 'MUC',
    originCity: 'Munich',
    originCountry: 'Germany',
    destination: 'LAX',
    destinationCity: 'Los Angeles',
    destinationCountry: 'United States',
    airline: 'Lufthansa',
    altitude: 32000,
    speed: 525,
    aircraftType: 'Airbus A350-900',
    heading: 300,
  }
];

export const getQuestionsForFlight = (flight: Flight): ClueQuestion[] => [
  {
    id: 'origin_continent',
    text: 'Which continent did this flight originate from?',
    options: ['North America', 'Europe', 'Asia', 'South America'],
    answer: flight.originCountry === 'United States' ? 'North America' : 'Europe',
  },
  {
    id: 'airline_country',
    text: 'What is the home country of the airline?',
    options: ['Germany', 'United Kingdom', 'United States', 'Australia'],
    answer: flight.airline.includes('United') ? 'United States' : 
            flight.airline.includes('British') ? 'United Kingdom' : 
            flight.airline.includes('Qantas') ? 'Australia' : 'Germany',
  },
  {
    id: 'altitude_range',
    text: 'What is the current cruising altitude?',
    options: ['Below 30,000 ft', '30,000 - 34,000 ft', '34,001 - 37,000 ft', 'Above 37,000 ft'],
    answer: flight.altitude > 37000 ? 'Above 37,000 ft' :
            flight.altitude > 34000 ? '34,001 - 37,000 ft' :
            flight.altitude >= 30000 ? '30,000 - 34,000 ft' : 'Below 30,000 ft',
  },
  {
    id: 'destination_coastal',
    text: 'Is the destination a coastal city?',
    options: ['Yes, definitely', 'No, inland', 'Landlocked country', 'Unknown'],
    answer: ['San Francisco', 'Los Angeles', 'Sydney', 'New York'].includes(flight.destinationCity) ? 'Yes, definitely' : 'No, inland',
  },
  {
    id: 'aircraft_maker',
    text: 'Who manufactured this aircraft?',
    options: ['Boeing', 'Airbus', 'Embraer', 'Bombardier'],
    answer: flight.aircraftType.includes('Boeing') ? 'Boeing' : 'Airbus',
  }
];