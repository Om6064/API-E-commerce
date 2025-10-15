import { useState, useEffect } from "react";
import "remixicon/fonts/remixicon.css";

const FilterSidebar = ({
  category,
  setCategory,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  rating,
  setRating,
  isOpen,
  setIsOpen,
}) => {
  const categories = [
    "electronics",
    "jewelery",
    "men's clothing",
    "women's clothing",
  ];

  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <>
      <aside
        className={`fixed md:static top-0 left-0 h-full md:h-auto bg-white dark:bg-gray-800/80 backdrop-blur-md shadow-xl rounded-r-3xl p-6 space-y-6 z-50 transition-transform duration-500
        ${isOpen ? "translate-x-0 w-72" : "-translate-x-full md:translate-x-0 md:w-1/4"}`}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            Filters
          </h2>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsOpen(false)}
              className="md:hidden bg-gray-200 dark:bg-gray-600 h-10 w-10 rounded-full flex items-center justify-center"
            >
              <i className="ri-close-line text-xl text-gray-800 dark:text-white" />
            </button>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="h-10 w-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center text-xl transition-all duration-300 hover:bg-gray-300 dark:hover:bg-gray-600"
            >
              <i
                className={`${
                  darkMode
                    ? "ri-moon-fill text-yellow-400"
                    : "ri-sun-fill text-orange-500"
                }`}
              />
            </button>
          </div>
        </div>

        <div className="space-y-6 overflow-y-auto max-h-[80vh]">
          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-2">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100"
            >
              <option value="">All</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-2">
              Price Range
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="border p-2 w-1/2 rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white"
              />
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="border p-2 w-1/2 rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-2">
              Rating
            </label>
            <div className="flex flex-col gap-2 text-gray-700 dark:text-gray-300">
              <label>
                <input
                  type="checkbox"
                  checked={rating === 3}
                  onChange={() => setRating(rating === 3 ? null : 3)}
                />{" "}
                3★ & above
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={rating === 4}
                  onChange={() => setRating(rating === 4 ? null : 4)}
                />{" "}
                4★ & above
              </label>
            </div>
          </div>
        </div>
      </aside>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
};

export default FilterSidebar;
