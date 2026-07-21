export default function GenreFilter({ type, setType }) {
  const filters = [
    { label: "All", value: "" },
    { label: "Movies", value: "movie" },
    { label: "Series", value: "series" },
    { label: "Episodes", value: "episode" },
  ];

  return (
    <div className="flex justify-center flex-wrap gap-4 mt-8 mb-12">
      {filters.map((item) => (
        <button
          key={item.value}
          onClick={() => setType(item.value)}
          className={`
            px-6 py-3 rounded-full
            text-sm md:text-base
            font-semibold
            transition-all duration-300
            cursor-pointer
            border

            ${
              type === item.value
                ? "bg-red-600 border-red-600 text-white shadow-lg shadow-red-600/30 scale-105"
                : "bg-slate-900 border-slate-700 text-gray-300 hover:bg-red-600 hover:border-red-600 hover:text-white"
            }
          `}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
