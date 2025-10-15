const SearchBar = ({ search, setSearch, onFilterClick }) => (
  <div className="sticky top-0 bg-gray-50 dark:bg-gray-900 z-10 pb-4">
    <div className="flex items-center justify-center gap-2 max-w-lg mx-auto px-2">
      <button
        onClick={onFilterClick}
        className="md:hidden bg-blue-500 text-white p-3 rounded-full shadow-md hover:bg-blue-600 transition"
      >
        <i className="ri-filter-3-line text-xl" />
      </button>

      <div className="relative flex-1">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 pl-10 rounded-full shadow-sm border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white transition"
        />
        <i className="ri-search-line absolute left-3 top-3 text-gray-400" />
      </div>
    </div>
  </div>
);

export default SearchBar;
