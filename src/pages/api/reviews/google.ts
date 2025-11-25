import type { APIRoute } from 'astro';

export const GET: APIRoute = async ({ locals }) => {
  const apiKey = locals?.runtime?.env?.GOOGLE_PLACES_API_KEY || import.meta.env.GOOGLE_PLACES_API_KEY;
  const placeId = 'ChIJ77-IBQT9NUYRY8r_v1-ridg'; // START DRIVE BVL Place ID
  
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'Missing API key' }), { 
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    // Fetch place details with reviews
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=name,rating,user_ratings_total,reviews&key=${apiKey}&language=ro`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch reviews');
    }

    const data = await response.json();

    if (data.status !== 'OK') {
      throw new Error(`API Error: ${data.status}`);
    }

    // Return formatted reviews
    return new Response(JSON.stringify({
      name: data.result.name,
      rating: data.result.rating,
      total_reviews: data.result.user_ratings_total,
      reviews: (data.result.reviews || []).map((review: any) => ({
        author: review.author_name,
        rating: review.rating,
        text: review.text,
        time: review.relative_time_description,
        profile_photo: review.profile_photo_url
      }))
    }), {
      status: 200,
      headers: { 
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=3600' // Cache for 1 hour
      }
    });

  } catch (error) {
    console.error('Error fetching reviews:', error);
    return new Response(JSON.stringify({ 
      error: 'Failed to fetch reviews',
      details: error instanceof Error ? error.message : 'Unknown error'
    }), { 
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
