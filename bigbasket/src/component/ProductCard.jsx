import { useCart } from "../context/CartContext";

function ProductCard({ product, onDelete }) {
  const { items, addToCart, updateQty } = useCart();
  const productId = product.productId || product.ProductId;
  const cartItem = items.find((i) => i.id === productId);

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100 flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden bg-gray-50">
        <img
          src={product.productImageUrl}
          alt={product.productName}
          className="w-full h-52 object-contain p-4 group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/300x200?text=No+Image";
          }}
        />
        {/* Category badge */}
        <span className="absolute top-3 left-3 bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full">
          {product.categoryName}
        </span>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        <h3 className="text-gray-800 font-semibold text-sm leading-snug line-clamp-2 min-h-10">
          {product.productName}
          <span className="p-5">  Id.No  {product.categoryId}</span>
        </h3>

        {/* Weight / unit info if available */}
        {product.unit && (
          <p className="text-xs text-gray-400">{product.unit}</p>
        )}

        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <div>
            <span className="text-lg font-bold text-gray-900">
              ₹{product.productPrice}
            </span>
            {product.mrpPrice && product.mrpPrice > product.productPrice && (
              <>
                <span className="text-xs text-gray-400 line-through ml-1.5">
                  ₹{product.mrpPrice}
                </span>
                <span className="text-xs text-green-600 font-semibold ml-1">
                  {Math.round(
                    ((product.mrpPrice - product.productPrice) /
                      product.mrpPrice) *
                      100
                  )}
                  % OFF
                </span>
              </>
            )}
          </div>

          {/* Add / Qty controls */}
          {cartItem ? (
            <div className="flex items-center gap-1 bg-green-600 rounded-lg overflow-hidden">
              <button
                onClick={() => updateQty(productId, cartItem.qty - 1)}
                className="text-white font-bold px-2.5 py-1.5 hover:bg-green-700 transition-colors cursor-pointer text-sm"
              >
                −
              </button>
              <span className="text-white text-xs font-bold px-2 min-w-6 text-center">
                {cartItem.qty}
              </span>
              <button
                onClick={() => updateQty(productId, cartItem.qty + 1)}
                className="text-white font-bold px-2.5 py-1.5 hover:bg-green-700 transition-colors cursor-pointer text-sm"
              >
                +
              </button>
            </div>
          ) : (
            <button
              onClick={() => addToCart(product)}
              className="bg-green-600 hover:bg-green-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors shrink-0 cursor-pointer"
            >
              ADD
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
