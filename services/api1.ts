

const fetchMoviesDetails = async ({query = 'batman'}: {query?: string} = {}) => {
  // Implementation here
  console.log("Fetching movies with query:", query);
  const response = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`);
  const data: MovieDetails = await response.json();

  return data;
}

export default fetchMoviesDetails;