export default function CategoryButtons({ type, setType }) {
  const categories = [
    { label: "All", value: "" },
    { label: "Movies", value: "movie" },
    { label: "Series", value: "series" },
    { label: "Episodes", value: "episode" },
  ];

  return (
    <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-4 mt-8 mb-12 px-4">
      {categories.map((item) => (
        <button
          key={item.value}
          onClick={() => setType(item.value)}
          className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 border
            ${
              type === item.value
                ? "bg-green-600 border-green-600 text-white shadow-lg shadow-green-600/30 scale-105"
                : "bg-slate-900 border-slate-700 text-gray-300 hover:bg-red-600 hover:border-red-600 hover:text-white hover:scale-105"
            }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
