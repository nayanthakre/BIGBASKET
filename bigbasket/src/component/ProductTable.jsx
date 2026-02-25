import ProductRow from "./ProductRow";

function ProductTable({ products, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th className="p-4">ID</th>
            <th className="p-4">Product</th>
            <th className="p-4">Category</th>
            <th className="p-4">Price</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <ProductRow
              key={product.productId}
              product={product}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;