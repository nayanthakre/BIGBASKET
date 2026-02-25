import { useState } from "react";
import Header from "../component/Header";
import ProductFormModal from "../component/ProductFormModal";
import {
  getALLProduct,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../Services/ProductService";

function Dashboard() {
  // Search state
  const [searchType, setSearchType] = useState("category"); // "category" | "product"
  const [searchId, setSearchId] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  const clearMessages = () => {
    setError("");
    setSuccess("");
  };

  // ─── SEARCH ───
  const handleSearch = () => {
    const id = Number(searchId);
    if (!id || id <= 0) {
      setError("Please enter a valid ID");
      return;
    }
    clearMessages();
    setLoading(true);
    setSearched(true);

    const request =
      searchType === "category"
        ? getALLProduct(id).then((res) => res.data.data || [])
        : getProductById(id).then((res) => {
            const d = res.data.data;
            return d ? (Array.isArray(d) ? d : [d]) : [];
          });

    request
      .then((data) => setProducts(data))
      .catch(() => {
        setProducts([]);
        setError("Failed to fetch. Check the ID and try again.");
      })
      .finally(() => setLoading(false));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  // ─── CREATE ───
  const handleCreate = async (formData) => {
    clearMessages();
    await createProduct(formData);
    setSuccess("Product created successfully!");
    if (searched) handleSearch(); // refresh
  };

  // ─── UPDATE ───
  const handleUpdate = async (formData) => {
    clearMessages();
    await updateProduct(formData);
    setSuccess("Product updated successfully!");
    if (searched) handleSearch(); // refresh
  };

  // ─── DELETE ───
  const handleDelete = async (id) => {
    if (!window.confirm(`Delete product #${id}?`)) return;
    clearMessages();
    try {
      await deleteProduct(id);
      setSuccess(`Product #${id} deleted successfully!`);
      setProducts((prev) => prev.filter((p) => (p.productId || p.ProductId) !== id));
    } catch {
      setError("Failed to delete product.");
    }
  };

  // ─── EDIT (open modal with data) ───
  const openEdit = (product) => {
    setEditData(product);
    setModalOpen(true);
  };

  const openCreate = () => {
    setEditData(null);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onSearch={() => {}} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Title + Add button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
            <p className="text-sm text-gray-500 mt-1">Manage products — Create, Read, Update, Delete</p>
          </div>
          <button
            onClick={openCreate}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors cursor-pointer text-sm flex items-center gap-2 self-start"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Product
          </button>
        </div>

        {/* Toast messages */}
        {success && (
          <div className="mb-4 p-3 rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm flex items-center justify-between">
            {success}
            <button onClick={() => setSuccess("")} className="text-green-400 hover:text-green-600 cursor-pointer">✕</button>
          </div>
        )}
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm flex items-center justify-between">
            {error}
            <button onClick={() => setError("")} className="text-red-400 hover:text-red-600 cursor-pointer">✕</button>
          </div>
        )}

        {/* Search panel */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search type toggle */}
            <div className="flex rounded-lg border border-gray-200 overflow-hidden self-start">
              <button
                onClick={() => { setSearchType("category"); clearMessages(); }}
                className={`px-4 py-2 text-sm font-medium transition cursor-pointer ${
                  searchType === "category"
                    ? "bg-green-600 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-50"
                }`}
              >
                By Category ID
              </button>
              <button
                onClick={() => { setSearchType("product"); clearMessages(); }}
                className={`px-4 py-2 text-sm font-medium transition cursor-pointer ${
                  searchType === "product"
                    ? "bg-green-600 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-50"
                }`}
              >
                By Product ID
              </button>
            </div>

            {/* Search input */}
            <div className="flex gap-3 flex-1">
              <input
                type="number"
                min="1"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={searchType === "category" ? "e.g. 131" : "e.g. 450"}
                className="flex-1 max-w-xs border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
              />
              <button
                onClick={handleSearch}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors cursor-pointer text-sm"
              >
                Search
              </button>
            </div>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="w-10 h-10 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
          </div>
        )}

        {/* Results table */}
        {!loading && searched && products.length > 0 && (
          <>
            <p className="text-sm text-gray-500 mb-4">
              Found <span className="font-semibold text-gray-800">{products.length}</span> product(s)
            </p>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      <th className="px-5 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">ID</th>
                      <th className="px-5 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Image</th>
                      <th className="px-5 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Product</th>
                      <th className="px-5 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">SKU</th>
                      <th className="px-5 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Category</th>
                      <th className="px-5 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Price</th>
                      <th className="px-5 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Delivery</th>
                      <th className="px-5 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {products.map((p) => {
                      const id = p.productId || p.ProductId;
                      return (
                        <tr key={id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-5 py-4 text-gray-500 font-mono text-xs">#{id}</td>
                          <td className="px-5 py-4">
                            <img
                              src={p.productImageUrl || p.ProductImageUrl}
                              alt={p.productName || p.ProductName}
                              className="w-12 h-12 rounded-lg object-contain bg-gray-50 border border-gray-100"
                              onError={(e) => { e.target.src = "https://via.placeholder.com/48?text=N/A"; }}
                            />
                          </td>
                          <td className="px-5 py-4">
                            <div className="font-medium text-gray-800">{p.productName || p.ProductName}</div>
                            <div className="text-xs text-gray-400 mt-0.5 line-clamp-1">
                              {p.productShortName || p.ProductShortName || "—"}
                            </div>
                          </td>
                          <td className="px-5 py-4 text-gray-500 text-xs">{p.productSku || p.ProductSku || "—"}</td>
                          <td className="px-5 py-4">
                            <span className="bg-green-50 text-green-700 text-xs font-medium px-2 py-1 rounded-full">
                              {p.categoryName || p.CategoryName || p.categoryId || p.CategoryId}
                            </span>
                          </td>
                          <td className="px-5 py-4 font-bold text-gray-800">₹{p.productPrice || p.ProductPrice}</td>
                          <td className="px-5 py-4 text-gray-500 text-xs">{p.deliveryTimeSpan || p.DeliveryTimeSpan || "—"}</td>
                          <td className="px-5 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => openEdit(p)}
                                className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-2.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDelete(id)}
                                className="text-red-600 hover:text-red-800 hover:bg-red-50 px-2.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Empty state */}
        {!loading && searched && products.length === 0 && !error && (
          <div className="text-center py-20">
            <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            <h3 className="text-gray-500 font-medium text-lg">No products found</h3>
            <p className="text-gray-400 text-sm mt-1">Try a different ID</p>
          </div>
        )}

        {/* Initial state */}
        {!loading && !searched && (
          <div className="text-center py-20">
            <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <h3 className="text-gray-500 font-medium text-lg">Search to manage products</h3>
            <p className="text-gray-400 text-sm mt-1">Search by Category ID or Product ID, or click "Add Product" to create one</p>
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      <ProductFormModal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditData(null); }}
        onSubmit={editData ? handleUpdate : handleCreate}
        initialData={editData}
        isEdit={!!editData}
      />
    </div>
  );
}

export default Dashboard;
