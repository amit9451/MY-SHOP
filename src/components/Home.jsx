import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-blue-800 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-1.5">
            Welcome to <span className="text-yellow-300">MyStore</span>
          </h1>
          <p className="text-lg md:text-xl mb-6">
            Find the best products at unbeatable prices. Shop now and get fast delivery!
          </p>

          {/* Shop Now Button */}
          <button
            onClick={() => navigate("/product")}
            className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition"
          >
            Shop Now
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home;
