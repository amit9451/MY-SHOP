import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Product from "./components/Product";
import Payment from "./components/Cart";

function App() {
  // ✅ Cart state lifted here so Navbar & Product can share
  const [cart, setCart] = useState([]);

  return (
    <BrowserRouter>
      {/* Navbar with cart prop */}
      <Navbar cart={cart} />

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/product"
          element={<Product cart={cart} setCart={setCart} />}
        />
        <Route path="/pay" element={<Payment cart={cart} setCart={setCart} />} />
      </Routes>

      {/* Footer */}
      <Footer />
    </BrowserRouter>
  );
}

export default App;
