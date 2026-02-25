function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
      <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">
        Categories
      </h3>
      <div className="flex flex-col gap-1">
        <button
          onClick={() => onSelect("All")}
          className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
            selected === "All"
              ? "bg-green-100 text-green-700"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          All Products
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onSelect(cat)}
            className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              selected === cat
                ? "bg-green-100 text-green-700"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CategoryFilter;
