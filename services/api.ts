// types (replace / expand to match your app)
// type Movie = { id: number | string; title: string; /* ... */ };
// type MovieDetails = any;

// export const TMDB_CONFIG = {
//   BASE_URL: "https://api.themoviedb.org/3",
//   // Put your TMDB value in EXPO_PUBLIC_MOVIE_API_KEY (for v3) or EXPO_PUBLIC_TMDB_V4_TOKEN (for v4)
//   API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,       // v3 API key (recommended)
//   BEARER_TOKEN: process.env.EXPO_PUBLIC_TMDB_V4_TOKEN,  // optional v4 token
//   USE_BEARER: false, // set true if you want to authenticate with v4 token in Authorization header
// };

// // small helper to build headers for fetch
// const buildHeaders = () => {
//   const headers: Record<string, string> = {
//     Accept: "application/json",
//   };

//   if (TMDB_CONFIG.USE_BEARER && TMDB_CONFIG.BEARER_TOKEN) {
//     headers["Authorization"] = `Bearer ${TMDB_CONFIG.BEARER_TOKEN}`;
//   }

//   return headers;
// };

// const handleNonOk = async (response: Response) => {
//   // try to give a helpful error (text may be html or json)
//   const text = await response.text().catch(() => "<no body>");
//   const message = `HTTP ${response.status} ${response.statusText} — ${text.slice(0, 1000)}`;
//   throw new Error(message);
// };

// export const fetchMovies = async ({ query }: { query: string }): Promise<Movie[]> => {
//   // Build the endpoint and include api_key if not using bearer
//   const base = TMDB_CONFIG.BASE_URL;
//   const endpoint = query
//     ? `${base}/search/movie?query=${encodeURIComponent(query)}`
//     : `${base}/discover/movie?sort_by=popularity.desc`;

//   // add API key query param unless using Bearer auth
//   const url = TMDB_CONFIG.USE_BEARER
//     ? endpoint
//     : `${endpoint}${endpoint.includes("?") ? "&" : "?"}api_key=${TMDB_CONFIG.API_KEY}`;

//   console.log("TMDB fetchMovies URL:", url);
//   console.log("Using headers:", buildHeaders());

//   const response = await fetch(url, {
//     method: "GET",
//     headers: buildHeaders(),
//   });
//  console.log("TMDB fetchMovies response status:", response, response.status);
//   if (!response.ok) await handleNonOk(response);

//   const data = await response.json().catch((e) => {
//     throw new Error("Failed to parse TMDB JSON: " + String(e));
//   });

//   // If TMDB returns results in an object, return them; otherwise try to be forgiving
//   const results = data?.results ?? data;
//   if (!Array.isArray(results)) {
//     // defensive: ensure we always return an array
//     return [];
//   }
//   return results;
// };

// export const fetchMovieDetails = async (movieId: string): Promise<MovieDetails> => {
//   const base = TMDB_CONFIG.BASE_URL;
//   const endpoint = `${base}/movie/${movieId}`;

//   const url = TMDB_CONFIG.USE_BEARER
//     ? endpoint
//     : `${endpoint}?api_key=${TMDB_CONFIG.API_KEY}`;

//   console.log("TMDB fetchMovieDetails URL:", url);

//   const response = await fetch(url, {
//     method: "GET",
//     headers: buildHeaders(),
//   });

//   if (!response.ok) await handleNonOk(response);

//   const data = await response.json().catch((e) => {
//     throw new Error("Failed to parse TMDB JSON: " + String(e));
//   });

//   return data;
// };
