import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

function Header({ onSearch }) {
  const [query, setQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isLoggedIn, logout } = useAuth();
  const { totalItems } = useCart();

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navLink = (to, label) => {
    const active = location.pathname === to;
    return (
      <Link
        to={to}
        className={`text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${
          active
            ? "bg-green-800 text-white"
            : "text-green-100 hover:bg-green-600 hover:text-white"
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <header className="bg-green-700 sticky top-0 z-50 shadow-lg">
      {/* Top bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="bg-white rounded-lg p-1.5">
            <span className="text-green-700 font-extrabold text-xl tracking-tight">bb</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-white font-bold text-xl leading-tight">bigbasket</h1>
            <p className="text-green-200 text-[10px] -mt-0.5 tracking-wide">TATA ENTERPRISE</p>
          </div>
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-1">
          {navLink("/", "Products")}
          {navLink("/dashboard", "Dashboard")}
        </nav>

        {/* Search */}
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for products..."
              value={query}
              onChange={handleSearch}
              className="w-full rounded-lg py-2.5 pl-4 pr-10 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-green-300 placeholder-gray-400"
            />
            <svg
              className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        {/* Right icons / Auth */}
        <div className="flex items-center gap-3 shrink-0">
          <Link to="/cart" className="relative text-white hover:text-green-200 transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-green-900 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          {isLoggedIn ? (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 bg-green-800 rounded-lg px-3 py-1.5">
                <svg className="w-4 h-4 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span className="text-white text-xs font-medium">
                  {user?.Name || user?.UserName || user?.name || user?.userName || "User"}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-white text-green-700 text-xs font-semibold px-4 py-1.5 rounded-lg hover:bg-green-50 transition-colors"
            >
              Login
            </Link>
          )}
        </div>
      </div>

      {/* Mobile nav */}
      <div className="md:hidden border-t border-green-600">
        <div className="max-w-7xl mx-auto px-4 py-2 flex gap-2">
          {navLink("/", "Products")}
          {navLink("/dashboard", "Dashboard")}
        </div>
      </div>
    </header>
  );
}

export default Header;
