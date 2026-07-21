import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MovieGrid from "../components/MovieGrid";
import useFavorites from "../hooks/useFavorites";

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-4xl font-bold">❤️ My Favorites</h1>

            <p className="text-gray-400 mt-2">
              Your saved favourite movies and series.
            </p>
          </div>

          <Link
            to="/"
            className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-semibold transition"
          >
            ← Back to Home
          </Link>
        </div>

        <div className="mt-10">
          {favorites.length === 0 ? (
            <div className="text-center py-24">
              <h2 className="text-3xl font-bold">No Favorites Yet ❤️</h2>

              <p className="text-gray-400 mt-4">
                Search movies and click the heart icon to save them here.
              </p>
            </div>
          ) : (
            <MovieGrid
              movies={favorites}
              loading={false}
              onMovieClick={() => {}}
            />
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
