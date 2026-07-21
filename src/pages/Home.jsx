import { useState } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import GenreFilter from "../components/GenreFilter";
import MovieGrid from "../components/MovieGrid";
import MovieModal from "../components/MovieModal";
import Footer from "../components/Footer";
import ScrollTop from "../components/ScrollTop";

import { searchMovies, getMovieDetails } from "../services/omdbApi";

export default function Home() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const [selectedMovie, setSelectedMovie] = useState(null);

  const handleSearch = async () => {
    if (!query.trim()) return;

    setLoading(true);

    const results = await searchMovies(query, type);

    setMovies(results);

    setLoading(false);
  };

  const handleMovieClick = async (movie) => {
    const details = await getMovieDetails(movie.imdbID);

    setSelectedMovie(details);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <Hero />

      <SearchBar query={query} setQuery={setQuery} onSearch={handleSearch} />

      <GenreFilter type={type} setType={setType} />

      <MovieGrid
        movies={movies}
        loading={loading}
        onMovieClick={handleMovieClick}
      />

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}

      <ScrollTop />

      <Footer />
    </div>
  );
}
