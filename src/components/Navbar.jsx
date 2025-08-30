import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { LuShoppingCart } from "react-icons/lu";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Active Link Styling
  const activeClass = ({ isActive }) =>
    isActive
      ? "text-yellow-300 font-bold"
      : "hover:text-gray-200 dark:hover:text-gray-300";

  // Dark Mode Toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Form Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("⚠️ Please enter email & password");
      return;
    }

    if (!email.includes("@")) {
      setError("⚠️ Invalid email address");
      return;
    }

    setError("");
    alert(`✅ Logged in with\nEmail: ${email}\nPassword: ${password}`);
    setOpen(false); // Close modal after login
  };

  return (
    <div className="fixed top-0 z-10 w-full bg-blue-600 dark:bg-gray-900 text-white p-4 flex justify-between items-center">
      {/* Logo */}
      <button className="font-bold text-xl">CURO24</button>

      {/* Navigation Links */}
      <div className="flex space-x-4">
        <NavLink to="/" className={activeClass}>
          Home
        </NavLink>
        <NavLink to="/about" className={activeClass}>
          About
        </NavLink>
        <NavLink to="/product" className={activeClass}>
          Product
        </NavLink>
      </div>

      <div className="flex items-center space-x-4">
        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 dark:text-white text-sm"
        >
          {darkMode ? "🌙 Dark" : "☀️ Light"}
        </button>

        {/* Login Button */}
        <button
          onClick={() => setOpen(true)}
          className="bg-white text-blue-600 px-4 py-1 rounded hover:bg-gray-100 dark:bg-gray-800 dark:text-white"
        >
          Login
        </button>

        <LuShoppingCart className="text-xl" />
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-96 relative text-gray-900 dark:text-gray-100">
            {/* Close Button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-2 right-2 text-gray-600 dark:text-gray-300"
            >
              ✕
            </button>

            <h2 className="text-2xl font-bold mb-4 text-center text-blue-600 dark:text-blue-400">
              Login / Signup
            </h2>

            {/* Error Message */}
            {error && (
              <p className="bg-red-100 text-red-600 text-sm p-2 rounded mb-2">
                {error}
              </p>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 dark:border-gray-600 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300 dark:bg-gray-700"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-gray-300 dark:border-gray-600 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300 dark:bg-gray-700"
                  placeholder="Enter your password"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
              >
                Submit
              </button>
            </form>

            {/* Extra Links */}
            <div className="mt-4 text-center">
              <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">
                Forgot Password?
              </a>
              <p className="mt-2">
                Don’t have an account?{" "}
                <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">
                  Sign Up
                </a>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Navbar;
