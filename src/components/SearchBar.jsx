import { Search } from "lucide-react";

export default function SearchBar({ query, setQuery, onSearch }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
      <div
        className="flex items-center bg-slate-900/80
        border border-slate-700 rounded-2xl
        overflow-hidden shadow-lg
        hover:border-red-500
        focus-within:border-red-500
        transition"
      >
       
        <div className="px-5 text-gray-400">
          <Search size={22} />
        </div>

        <input
          type="text"
          placeholder="Search movies, series..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 bg-transparent py-4 px-2 text-white
          placeholder:text-gray-500 outline-none text-lg"
        />

        
        <button
          type="submit"
          className="bg-red-600 hover:bg-red-700
          px-8 py-4 font-semibold
          transition duration-300 cursor-pointer"
        >
          Search
        </button>
      </div>
    </form>
  );
}
