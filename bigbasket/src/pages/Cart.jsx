import { Link, useNavigate } from "react-router-dom";
import Header from "../component/Header";
import { useCart } from "../context/CartContext";

function Cart() {
  const navigate = useNavigate();
  const {
    items,
    updateQty,
    removeFromCart,
    clearCart,
    totalItems,
    subtotal,
    gstAmount,
    gstPercent,
    grandTotal,
  } = useCart();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onSearch={() => {}} />

      <div className="max-w-5xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Shopping Cart
          {totalItems > 0 && (
            <span className="text-sm font-normal text-gray-500 ml-2">
              ({totalItems} item{totalItems > 1 ? "s" : ""})
            </span>
          )}
        </h2>

        {items.length === 0 ? (
          /* Empty cart */
          <div className="text-center py-20">
            <svg
              className="w-20 h-20 text-gray-300 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
              />
            </svg>
            <h3 className="text-gray-500 font-medium text-lg">
              Your cart is empty
            </h3>
            <p className="text-gray-400 text-sm mt-1 mb-6">
              Add some products to get started
            </p>
            <Link
              to="/"
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors text-sm"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Cart items */}
            <div className="flex-1">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Header row */}
                <div className="hidden sm:grid grid-cols-12 gap-4 px-5 py-3 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <div className="col-span-5">Product</div>
                  <div className="col-span-2 text-center">Price</div>
                  <div className="col-span-3 text-center">Quantity</div>
                  <div className="col-span-2 text-right">Total</div>
                </div>

                {/* Items */}
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-12 gap-4 items-center px-5 py-4 border-b border-gray-50 hover:bg-gray-50 transition-colors"
                  >
                    {/* Product info */}
                    <div className="col-span-12 sm:col-span-5 flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-contain bg-gray-50 border border-gray-100 shrink-0"
                        onError={(e) => {
                          e.target.src =
                            "https://via.placeholder.com/64?text=N/A";
                        }}
                      />
                      <div className="min-w-0">
                        <h4 className="text-sm font-medium text-gray-800 line-clamp-2">
                          {item.name}
                        </h4>
                        {item.category && (
                          <span className="text-xs text-gray-400">
                            {item.category}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Price */}
                    <div className="col-span-4 sm:col-span-2 text-center text-sm text-gray-600">
                      ₹{item.price}
                    </div>

                    {/* Quantity */}
                    <div className="col-span-4 sm:col-span-3 flex items-center justify-center gap-1">
                      <button
                        onClick={() => updateQty(item.id, item.qty - 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 transition cursor-pointer text-sm font-bold"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-sm font-semibold text-gray-800">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, item.qty + 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 transition cursor-pointer text-sm font-bold"
                      >
                        +
                      </button>
                    </div>

                    {/* Row total + remove */}
                    <div className="col-span-4 sm:col-span-2 text-right">
                      <p className="text-sm font-bold text-gray-800">
                        ₹{item.price * item.qty}
                      </p>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-xs text-red-500 hover:text-red-700 transition cursor-pointer mt-0.5"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}

                {/* Clear cart */}
                <div className="px-5 py-3 flex justify-between items-center">
                  <Link
                    to="/"
                    className="text-green-600 hover:text-green-700 text-sm font-medium"
                  >
                    ← Continue Shopping
                  </Link>
                  <button
                    onClick={clearCart}
                    className="text-red-500 hover:text-red-700 text-sm font-medium cursor-pointer"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            </div>

            {/* Order summary */}
            <div className="lg:w-80 shrink-0">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-20">
                <h3 className="text-lg font-bold text-gray-800 mb-4">
                  Order Summary
                </h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal ({totalItems} items)</span>
                    <span className="font-medium text-gray-800">
                      ₹{subtotal.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>GST ({gstPercent}%)</span>
                    <span className="font-medium text-gray-800">
                      ₹{gstAmount.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Delivery</span>
                    <span className="font-medium text-green-600">FREE</span>
                  </div>

                  <div className="border-t border-gray-100 pt-3 mt-3">
                    <div className="flex justify-between">
                      <span className="text-base font-bold text-gray-800">
                        Grand Total
                      </span>
                      <span className="text-base font-bold text-green-700">
                        ₹{grandTotal.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                      Inclusive of GST ₹{gstAmount.toLocaleString()}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => navigate("/checkout")}
                  className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors cursor-pointer text-sm"
                >
                  Proceed to Checkout
                </button>

                {/* GST breakup */}
                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">
                    Tax Breakup
                  </p>
                  <div className="text-xs text-gray-500 space-y-1">
                    <div className="flex justify-between">
                      <span>CGST (9%)</span>
                      <span>₹{Math.round(gstAmount / 2).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>SGST (9%)</span>
                      <span>₹{Math.round(gstAmount / 2).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between font-medium text-gray-700 border-t border-gray-200 pt-1 mt-1">
                      <span>Total Tax</span>
                      <span>₹{gstAmount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
