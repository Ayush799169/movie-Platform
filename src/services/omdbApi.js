const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = "https://www.omdbapi.com/";

export async function searchMovies(query, type = "") {
  try {
    const url = `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}${
      type ? `&type=${type}` : ""
    }`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.Response === "True") {
      return data.Search;
    }

    return [];
  } catch (error) {
    console.error("Search Error:", error);
    return [];
  }
}

export async function getMovieDetails(id) {
  try {
    const response = await fetch(
      `${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`,
    );

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Details Error:", error);
    return null;
  }
}
