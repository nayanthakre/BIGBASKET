function ProductRow({ product, onDelete }) {
  return (
    <tr className="border-b hover:bg-gray-50">
      <td className="p-4">#{product.productId}</td>

      <td className="p-4 flex items-center gap-3">
        <img
          src={product.productImageUrl}
          alt={product.productName}
          className="w-5 h-5 object-cover rounded"
        />
        {product.productName}
      </td>
    
      <td className="p-4">{product.categoryName}</td>

      <td className="p-4 font-bold">₹{product.productPrice}</td>

      <td className="p-4 flex gap-2">
        <button className="text-blue-500">Edit</button>
        <button
          onClick={() => onDelete(product.productId)}
          className="text-red-500"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default ProductRow;