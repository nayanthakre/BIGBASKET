import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../component/Header";
import { useCart } from "../context/CartContext";

function Checkout() {
  const navigate = useNavigate();
  const { items, subtotal, gstAmount, gstPercent, grandTotal, totalItems, clearCart } = useCart();

  const [form, setForm] = useState({
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [processing, setProcessing] = useState(false);

  // Redirect if cart is empty
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header onSearch={() => {}} />
        <div className="text-center py-20">
          <h3 className="text-gray-500 font-medium text-lg">Nothing to checkout</h3>
          <button
            onClick={() => navigate("/")}
            className="mt-4 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors text-sm cursor-pointer"
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    let { name, value } = e.target;
    // Format card number with spaces
    if (name === "cardNumber") {
      value = value.replace(/\D/g, "").slice(0, 16);
      value = value.replace(/(.{4})/g, "$1 ").trim();
    }
    // Format expiry MM/YY
    if (name === "expiry") {
      value = value.replace(/\D/g, "").slice(0, 4);
      if (value.length >= 3) value = value.slice(0, 2) + "/" + value.slice(2);
    }
    // CVV max 3 digits
    if (name === "cvv") {
      value = value.replace(/\D/g, "").slice(0, 3);
    }
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePay = (e) => {
    e.preventDefault();
    setProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      clearCart();
      navigate("/payment-success");
    }, 2000);
  };

  const methods = [
    { id: "card", label: "Credit / Debit Card", icon: "💳" },
    { id: "upi", label: "UPI", icon: "📱" },
    { id: "cod", label: "Cash on Delivery", icon: "💵" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onSearch={() => {}} />

      <div className="max-w-5xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Checkout</h2>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Payment form */}
          <div className="flex-1">
            {/* Payment method selector */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-4">
              <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4">
                Payment Method
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {methods.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id)}
                    className={`p-3 rounded-xl border-2 text-center transition-all cursor-pointer ${
                      paymentMethod === m.id
                        ? "border-green-500 bg-green-50"
                        : "border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    <span className="text-2xl block mb-1">{m.icon}</span>
                    <span className="text-xs font-medium text-gray-700">{m.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Card form */}
            {paymentMethod === "card" && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4">
                  Card Details
                </h3>
                <form onSubmit={handlePay} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Card Number</label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={form.cardNumber}
                      onChange={handleChange}
                      placeholder="1234 5678 9012 3456"
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent tracking-widest"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Name on Card</label>
                    <input
                      type="text"
                      name="cardName"
                      value={form.cardName}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">Expiry</label>
                      <input
                        type="text"
                        name="expiry"
                        value={form.expiry}
                        onChange={handleChange}
                        placeholder="MM/YY"
                        required
                        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">CVV</label>
                      <input
                        type="password"
                        name="cvv"
                        value={form.cvv}
                        onChange={handleChange}
                        placeholder="•••"
                        required
                        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={processing}
                    className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition-colors cursor-pointer text-sm mt-2"
                  >
                    {processing ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        Processing Payment...
                      </span>
                    ) : (
                      `Pay ₹${grandTotal.toLocaleString()}`
                    )}
                  </button>
                </form>
              </div>
            )}

            {/* UPI form */}
            {paymentMethod === "upi" && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4">
                  UPI Payment
                </h3>
                <form onSubmit={handlePay} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">UPI ID</label>
                    <input
                      type="text"
                      placeholder="yourname@upi"
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={processing}
                    className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition-colors cursor-pointer text-sm"
                  >
                    {processing ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        Processing...
                      </span>
                    ) : (
                      `Pay ₹${grandTotal.toLocaleString()}`
                    )}
                  </button>
                </form>
              </div>
            )}

            {/* COD */}
            {paymentMethod === "cod" && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4">
                  Cash on Delivery
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  Pay ₹{grandTotal.toLocaleString()} when your order arrives at your doorstep.
                </p>
                <button
                  onClick={handlePay}
                  disabled={processing}
                  className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition-colors cursor-pointer text-sm"
                >
                  {processing ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Placing Order...
                    </span>
                  ) : (
                    "Place Order"
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Order summary sidebar */}
          <div className="lg:w-80 shrink-0">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-20">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Order Summary</h3>

              {/* Items list */}
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-10 h-10 rounded-lg object-contain bg-gray-50 border border-gray-100 shrink-0"
                      onError={(e) => { e.target.src = "https://via.placeholder.com/40?text=N/A"; }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-700 font-medium line-clamp-1">{item.name}</p>
                      <p className="text-xs text-gray-400">x{item.qty}</p>
                    </div>
                    <span className="text-xs font-semibold text-gray-800 shrink-0">
                      ₹{(item.price * item.qty).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-3 space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({totalItems} items)</span>
                  <span className="font-medium">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>GST ({gstPercent}%)</span>
                  <span className="font-medium">₹{gstAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span className="font-medium text-green-600">FREE</span>
                </div>
                <div className="border-t border-gray-100 pt-2 flex justify-between">
                  <span className="text-base font-bold text-gray-800">Total</span>
                  <span className="text-base font-bold text-green-700">₹{grandTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
