// MovieList.jsx: รับผิดชอบการวนลูปแสดงรายการหนังให้เลือก


function MovieList({ movies, selectedMovie, onChange, error }) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-semibold text-gray-800 mb-2">
        เลือกหนังที่คุณชอบ (Select your favorite movie)<span className="text-red-500">*</span>
      </label>

      <div
        className={`p-3 rounded-lg transition-colors ${
          error ? "border border-red-500" : ""
        }`}
      >
        <div className="space-y-3">
          {movies.map((movie) => (
            <label
              key={movie.title}
              className="flex items-start gap-3 cursor-pointer group"
            >
              <input
                type="radio"
                name="selectedMovie"
                value={movie.title}
                checked={selectedMovie === movie.title}
                onChange={onChange}
                className="mt-1 w-4 h-4 accent-purple-600 cursor-pointer"
              />
              <div className="text-sm leading-snug">
                <div className="font-medium text-gray-900 group-hover:text-purple-700">
                  {movie.title} ({movie.year})
                </div>
                <div className="text-gray-500 text-xs mt-0.5">
                  Director: {movie.director}
                </div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
    </div>
  );
}

export default MovieList;
