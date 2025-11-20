

export const fetchMovies = async ({query = 'batman'}: {query?: string} = {}) => {
  // Implementation here
  // console.log("Fetching movies with query:", query);
  try {
    const response = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`);
    const data = await response.json();
    return data;
    
  } catch (error) {
    console.log(error);
    throw error;
  }

}

export const fetchMoviesDetails = async (movieId : string | number ) => {
   try{
    const response = await fetch(`https://api.tvmaze.com/shows/${movieId}`);
    const data = await response.json();
    return data;
   }catch (error){
    console.log(error);
    throw error;
   }
}