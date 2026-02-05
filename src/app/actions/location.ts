
'use server';

/**
 * Fetches real-world location details (landmarks, cities, businesses) 
 * near a coordinate using SerpApi's Google Maps engine.
 */
export async function fetchLocationContext(lat: number, lng: number) {
  const API_KEY = process.env.SERPAPI_API_KEY;
  
  if (!API_KEY) {
    console.warn('SERPAPI_API_KEY is missing. Using generic location data.');
    return null;
  }

  try {
    const response = await fetch(
      `https://serpapi.com/search.json?engine=google_maps&ll=@${lat},${lng},10z&type=search&q=landmarks&api_key=${API_KEY}`,
      { next: { revalidate: 3600 } } // Cache for 1 hour
    );

    if (!response.ok) {
      throw new Error(`SerpApi error: ${response.status}`);
    }

    const data = await response.json();
    
    // Extract a few interesting local results
    const localResults = data.local_results?.map((res: any) => ({
      name: res.title,
      type: res.type,
      rating: res.rating,
      address: res.address
    })) || [];

    return {
      placeName: data.search_information?.location_matched || 'Unknown Region',
      nearby: localResults.slice(0, 3)
    };
  } catch (error) {
    console.error('Error fetching SerpApi data:', error);
    return null;
  }
}
