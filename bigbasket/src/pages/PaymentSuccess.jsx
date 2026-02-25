import { Link } from "react-router-dom";

function PaymentSuccess() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        {/* Success animation */}
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
          <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-gray-800 mb-2">Payment Successful!</h1>
        <p className="text-gray-500 mb-2">
          Thank you for your order. Your payment has been processed successfully.
        </p>
        <p className="text-sm text-gray-400 mb-8">
          Order confirmation has been sent. Your groceries will be delivered soon!
        </p>

        {/* Order ID (dummy) */}
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-8 inline-block">
          <p className="text-xs text-green-600 font-medium uppercase tracking-wider mb-1">Order ID</p>
          <p className="text-lg font-bold text-green-700 tracking-wider">
            #BB{Date.now().toString().slice(-8)}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors text-sm"
          >
            Continue Shopping
          </Link>
          <Link
            to="/"
            className="border border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold px-8 py-3 rounded-lg transition-colors text-sm"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PaymentSuccess;
