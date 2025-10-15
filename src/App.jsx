import { useEffect, useState } from "react";
import FilterSidebar from "./components/FilterSidebar";
import ProductCard from "./components/ProductCard";
import SearchBar from "./components/SearchBar";
import Pagination from "./components/Pagination";
import "remixicon/fonts/remixicon.css";

const App = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [rating, setRating] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Sidebar open/close
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProducts(data);
      setFiltered(data);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let temp = [...products];

    if (search) temp = temp.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );
    if (category) temp = temp.filter((p) => p.category === category);
    if (minPrice) temp = temp.filter((p) => p.price >= Number(minPrice));
    if (maxPrice) temp = temp.filter((p) => p.price <= Number(maxPrice));
    if (rating === 3) temp = temp.filter((p) => p.rating.rate >= 3);
    if (rating === 4) temp = temp.filter((p) => p.rating.rate >= 4);

    setFiltered(temp);
    setCurrentPage(1);
  }, [search, category, minPrice, maxPrice, rating, products]);

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = filtered.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <FilterSidebar
        category={category}
        setCategory={setCategory}
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        rating={rating}
        setRating={setRating}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      <main className="flex-1 p-6 md:p-10">
        <SearchBar
          search={search}
          setSearch={setSearch}
          onFilterClick={() => setIsSidebarOpen(true)} // 👈 control sidebar
        />

        {loading ? (
          <div className="flex justify-center items-center h-screen mt-10">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500"></div>
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-center text-gray-600 mt-10">
            No products found 😢
          </p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-6">
              {currentProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPrev={() =>
                currentPage > 1 && setCurrentPage((p) => p - 1)
              }
              onNext={() =>
                currentPage < totalPages && setCurrentPage((p) => p + 1)
              }
            />
          </>
        )}
      </main>
    </div>
  );
};

export default App;
