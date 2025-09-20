export default function SearchBar({ city, setCity, handleSearch }) {
  return (
    <div className="flex flex-col sm:flex-row justify-center items-center gap-3 w-full max-w-lg">
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city..."
        className="border p-3 rounded-xl w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
      />
      <button
        onClick={handleSearch}
        className="bg-yellow-400 text-black font-semibold px-6 py-3 rounded-xl shadow-md hover:bg-yellow-500 transition-all"
      >
        Search
      </button>
    </div>
  );
}
