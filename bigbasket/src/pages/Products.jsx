import { useEffect, useMemo, useState } from "react";
import Header from "../component/Header";
import ProductCard from "../component/ProductCard";
import CategoryFilter from "../component/CategoryFilter";
import { deleteProduct, getAllProducts } from "../Services/ProductService";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const fetchProducts = () => {
    setLoading(true);
    getAllProducts()
      .then((res) => {
        setProducts(res.data.data);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    await deleteProduct(id);
    fetchProducts();
  };

  // Derive unique categories
  const categories = useMemo(() => {
    const cats = [...new Set(products.map((p) => p.categoryName))];
    return cats.sort();
  }, [products]);

  // Filtered products
  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCategory =
        selectedCategory === "All" || p.categoryName === selectedCategory;
      const matchSearch =
        !search ||
        p.productName.toLowerCase().includes(search.toLowerCase()) ||
        p.categoryName.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [products, selectedCategory, search]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onSearch={setSearch} />

      {/* Banner */}
      <div className="bg-linear-to-r from-green-600 to-green-500 text-white">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h2 className="text-2xl font-bold">Fresh Groceries & More</h2>
          <p className="text-green-100 text-sm mt-1">
            Get the best quality products delivered to your doorstep
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 flex gap-6">
        {/* Sidebar */}
        <aside className="hidden lg:block w-56 shrink-0">
          <div className="sticky top-20">
            <CategoryFilter
              categories={categories}
              selected={selectedCategory}
              onSelect={setSelectedCategory}
            />
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0">
          {/* Mobile category chips */}
          <div className="lg:hidden flex gap-2 overflow-x-auto pb-4 mb-2 scrollbar-hide">
            <button
              onClick={() => setSelectedCategory("All")}
              className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium border transition cursor-pointer ${
                selectedCategory === "All"
                  ? "bg-green-600 text-white border-green-600"
                  : "bg-white text-gray-600 border-gray-200 hover:border-green-300"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium border transition cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-green-600 text-white border-green-600"
                    : "bg-white text-gray-600 border-gray-200 hover:border-green-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Results count */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-semibold text-gray-800">
                {filtered.length}
              </span>{" "}
              products
              {selectedCategory !== "All" && (
                <span>
                  {" "}
                  in{" "}
                  <span className="text-green-600 font-medium">
                    {selectedCategory}
                  </span>
                </span>
              )}
            </p>
          </div>

          {/* Loading state */}
          {loading && (
            <div className="flex items-center justify-center py-20">
              <div className="w-10 h-10 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
            </div>
          )}

          {/* Products grid */}
          {!loading && filtered.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((product) => (
                <ProductCard
                  key={product.productId}
                  product={product}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}

          {/* Empty state */}
          {!loading && filtered.length === 0 && (
            <div className="text-center py-20">
              <svg
                className="w-16 h-16 text-gray-300 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <h3 className="text-gray-500 font-medium text-lg">
                No products found
              </h3>
              <p className="text-gray-400 text-sm mt-1">
                Try a different search or category
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Products;