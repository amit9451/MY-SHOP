import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { FaTrash } from "react-icons/fa"; // delete icon

const categoryIcons = {
  electronics: "💻",
  jewelery: "💍",
  "men's clothing": "👕",
  "women's clothing": "👗",
  all: "🛍️",
};

function Product({ cart, setCart }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sort, setSort] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [lastRemoved, setLastRemoved] = useState(null); // ✅ Undo support
  const itemsPerPage = 6;

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data.map((p) => ({ ...p, quantity: 0 }))))
      .catch((err) => console.error(err));
  }, []);

  const categories = ["all", ...new Set(products.map((p) => p.category))];

  // Filter + Search
  let filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );
  if (selectedCategory !== "all") {
    filtered = filtered.filter((p) => p.category === selectedCategory);
  }

  // Sort
  filtered = filtered.sort((a, b) =>
    sort === "asc" ? a.price - b.price : b.price - a.price
  );

  // Pagination
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filtered.slice(indexOfFirstItem, indexOfLastItem);
  const goToPage = (page) => setCurrentPage(page);

  // Add to Cart
  const addToCart = (productId) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId && p.quantity < 5
          ? { ...p, quantity: p.quantity + 1 }
          : p
      )
    );

    setCart((prev) => {
      const exists = prev.find((item) => item.id === productId);
      if (exists) {
        if (exists.quantity < 5) {
          return prev.map((item) =>
            item.id === productId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        return prev;
      } else {
        const prod = products.find((p) => p.id === productId);
        return [...prev, { ...prod, quantity: 1 }];
      }
    });
  };

  // Increase quantity
  const increaseQty = (productId) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId && item.quantity < 5
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId && p.quantity < 5
          ? { ...p, quantity: p.quantity + 1 }
          : p
      )
    );
  };

  // Decrease quantity
  const decreaseQty = (productId) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === productId && item.quantity > 1
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId && p.quantity > 0
          ? { ...p, quantity: p.quantity - 1 }
          : p
      )
    );
  };

  // Remove from Cart with Undo
  const removeFromCart = (productId) => {
    const removedItem = cart.find((item) => item.id === productId);
    setLastRemoved(removedItem); // save last removed
    setCart((prev) => prev.filter((item) => item.id !== productId));
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, quantity: 0 } : p))
    );

    // show Undo alert
    Swal.fire({
      icon: "info",
      title: "Item Removed",
      text: `${removedItem.title} removed from cart.`,
      showCancelButton: true,
      confirmButtonText: "Undo",
      cancelButtonText: "Close",
    }).then((result) => {
      if (result.isConfirmed && lastRemoved) {
        setCart((prev) => [...prev, lastRemoved]);
        setProducts((prev) =>
          prev.map((p) =>
            p.id === lastRemoved.id
              ? { ...p, quantity: lastRemoved.quantity }
              : p
          )
        );
        setLastRemoved(null);
      }
    });
  };

  const cartTotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="p-6 pt-24">
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      {/* Search + Filter + Sort */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="border p-2 rounded flex-1"
        />
        <select
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(e.target.value);
            setCurrentPage(1);
          }}
          className="border p-2 rounded"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {categoryIcons[cat] || "🛍️"}{" "}
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="asc">Price: Low to High</option>
          <option value="desc">Price: High to Low</option>
        </select>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentItems.map((p) => (
          <div
            key={p.id}
            className="border rounded-lg shadow-md p-4 flex flex-col items-center"
          >
            <div className="text-3xl mb-2">{categoryIcons[p.category]}</div>
            <img
              src={p.image}
              alt={p.title}
              className="h-40 w-40 object-contain mb-4"
            />
            <h2 className="font-semibold text-lg text-gray-800 mb-2 text-center">
              {p.title.length > 30
                ? p.title.slice(0, 30) + "..."
                : p.title}
            </h2>
            <p className="text-blue-600 font-bold text-xl mb-2">
              ${p.price}
            </p>
            <p className="text-gray-700 mb-2">Quantity: {p.quantity} / 5</p>
            <button
              onClick={() => addToCart(p.id)}
              disabled={p.quantity >= 5}
              className={`w-full py-2 rounded-lg ${
                p.quantity >= 5
                  ? "bg-gray-400 text-white cursor-not-allowed"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
            >
              {p.quantity >= 5 ? "Sold Out" : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-6">
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Prev
          </button>
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => goToPage(i + 1)}
              className={`px-3 py-1 border rounded ${
                currentPage === i + 1 ? "bg-blue-500 text-white" : ""
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}

      {/* Cart */}
      {cart.length > 0 && (
        <div className="mt-8 p-4 border rounded shadow bg-gray-50">
          <h2 className="text-xl font-bold mb-2">🛒 Cart</h2>
          <ul>
            {cart.map((item, idx) => (
              <li
                key={idx}
                className="flex justify-between items-center border-b py-2"
              >
                <span className="flex-1">{item.title}</span>

                {/* quantity controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="px-2 py-1 bg-gray-300 rounded"
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => increaseQty(item.id)}
                    disabled={item.quantity >= 5}
                    className="px-2 py-1 bg-gray-300 rounded disabled:opacity-50"
                  >
                    +
                  </button>
                </div>

                <span className="ml-4">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>

                {/* delete icon */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="ml-4 text-red-600 hover:text-red-800"
                >
                  <FaTrash />
                </button>
              </li>
            ))}
          </ul>
          <p className="font-bold mt-2">Total: ${cartTotal.toFixed(2)}</p>
        </div>
      )}
    </div>
  );
}

export default Product;
