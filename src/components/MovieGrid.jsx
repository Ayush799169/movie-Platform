import MovieCard from "./MovieCard";

export default function MovieGrid({ movies, loading, onMovieClick }) {
  if (loading) {
    return (
      <div className="text-center py-20 text-xl text-white">
        Loading Movies...
      </div>
    );
  }

  if (!movies.length) {
    return (
      <div className="text-center py-20 text-gray-400 text-xl">
        Search your favourite movie 🍿
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 pb-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} onClick={onMovieClick} />
        ))}
      </div>
    </div>
  );
}
