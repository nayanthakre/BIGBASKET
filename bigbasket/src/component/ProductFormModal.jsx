import { useEffect, useState } from "react";

const emptyForm = {
  ProductId: 0,
  ProductSku: "",
  ProductName: "",
  ProductPrice: 0,
  ProductShortName: "",
  ProductDescription: "",
  CreatedDate: new Date().toISOString(),
  DeliveryTimeSpan: "",
  CategoryId: 0,
  ProductImageUrl: "",
  UserId: 0,
};

function ProductFormModal({ isOpen, onClose, onSubmit, initialData, isEdit }) {
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setForm({
        ProductId: initialData.productId || initialData.ProductId || 0,
        ProductSku: initialData.productSku || initialData.ProductSku || "",
        ProductName: initialData.productName || initialData.ProductName || "",
        ProductPrice: initialData.productPrice || initialData.ProductPrice || 0,
        ProductShortName: initialData.productShortName || initialData.ProductShortName || "",
        ProductDescription: initialData.productDescription || initialData.ProductDescription || "",
        CreatedDate: initialData.createdDate || initialData.CreatedDate || new Date().toISOString(),
        DeliveryTimeSpan: initialData.deliveryTimeSpan || initialData.DeliveryTimeSpan || "",
        CategoryId: initialData.categoryId || initialData.CategoryId || 0,
        ProductImageUrl: initialData.productImageUrl || initialData.ProductImageUrl || "",
        UserId: initialData.userId || initialData.UserId || 0,
      });
    } else {
      setForm({ ...emptyForm, CreatedDate: new Date().toISOString() });
    }
  }, [initialData, isOpen]);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onSubmit(form);
      onClose();
    } catch {
      // error handled by parent
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const fields = [
    { name: "ProductName", label: "Product Name", type: "text", required: true },
    { name: "ProductShortName", label: "Short Name", type: "text" },
    { name: "ProductSku", label: "SKU", type: "text" },
    { name: "ProductPrice", label: "Price (₹)", type: "number", required: true },
    { name: "CategoryId", label: "Category ID", type: "number", required: true },
    { name: "DeliveryTimeSpan", label: "Delivery Time", type: "text" },
    { name: "ProductImageUrl", label: "Image URL", type: "text" },
    { name: "UserId", label: "User ID", type: "number" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-800">
            {isEdit ? "Edit Product" : "Add New Product"}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {fields.map((f) => (
            <div key={f.name}>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                {f.label} {f.required && <span className="text-red-400">*</span>}
              </label>
              <input
                type={f.type}
                name={f.name}
                value={form[f.name]}
                onChange={handleChange}
                required={f.required}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
              />
            </div>
          ))}

          {/* Description (textarea) */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Description</label>
            <textarea
              name="ProductDescription"
              value={form.ProductDescription}
              onChange={handleChange}
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-lg text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2 rounded-lg text-sm font-semibold text-white bg-green-600 hover:bg-green-700 disabled:opacity-50 transition cursor-pointer"
            >
              {submitting ? "Saving..." : isEdit ? "Update Product" : "Create Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductFormModal;
