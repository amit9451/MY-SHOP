import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { LuShoppingCart, LuMenu, LuX } from "react-icons/lu";

function Navbar({ cart }) {
  const location = useLocation();
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path) =>
    location.pathname === path
      ? "text-yellow-400 font-bold"
      : "text-white hover:text-yellow-300";

  return (
    <nav className="bg-gray-800 text-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold">
            My Shop
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className={isActive("/")}>
              Home
            </Link>
            <Link to="/about" className={isActive("/about")}>
              About
            </Link>
            <Link to="/product" className={isActive("/product")}>
              Products
            </Link>
            <Link to="/pay" className={isActive("/pay")}>
              <div className="relative flex items-center">
                <LuShoppingCart size={24} />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                    {totalItems}
                  </span>
                )}
              </div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <LuX size={28} /> : <LuMenu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-800 px-4 pt-2 pb-4 space-y-2">
          <Link
            to="/"
            className={isActive("/")}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={isActive("/about")}
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>
          <Link
            to="/product"
            className={isActive("/product")}
            onClick={() => setMenuOpen(false)}
          >
            Products
          </Link>
          <Link
            to="/pay"
            className={isActive("/pay")}
            onClick={() => setMenuOpen(false)}
          >
            <div className="relative flex items-center">
              <LuShoppingCart size={24} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {totalItems}
                </span>
              )}
            </div>
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
