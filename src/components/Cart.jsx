import React, { useState } from "react";
import Swal from "sweetalert2";
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";

function Payment({ cart, setCart }) {
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity < 5
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.quantity > 1
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const deleteItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Basic Luhn check for card number
  const isValidCard = (number) => {
    const sanitized = number.replace(/\D/g, "");
    let sum = 0;
    let shouldDouble = false;
    for (let i = sanitized.length - 1; i >= 0; i--) {
      let digit = parseInt(sanitized.charAt(i));
      if (shouldDouble) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
      shouldDouble = !shouldDouble;
    }
    return sum % 10 === 0;
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "Cart is empty!",
        text: "Please add products to your cart before checkout.",
      });
      return;
    }

    // Payment validation
    if (paymentMethod === "upi" && !upiId) {
      Swal.fire({ icon: "error", title: "UPI ID required" });
      return;
    }
    if (paymentMethod === "card") {
      if (!cardNumber || !cardName || !expiry || !cvv) {
        Swal.fire({ icon: "error", title: "All card fields are required" });
        return;
      }
      if (!isValidCard(cardNumber)) {
        Swal.fire({ icon: "error", title: "Invalid card number" });
        return;
      }
    }

    const summaryHtml = cart
      .map(
        (item, idx) =>
          `<div style="display:flex; justify-content:space-between; margin-bottom:4px;">
            <span>${idx + 1}. ${item.title}</span>
            <span>${item.quantity} × $${item.price.toFixed(2)} = $${(
            item.quantity * item.price
          ).toFixed(2)}</span>
          </div>`
      )
      .join("");

    Swal.fire({
      icon: "success",
      title: "Order Successful!",
      html: `
        <div style="max-height:300px; overflow-y:auto; text-align:left; font-family:monospace; border:1px solid #ddd; padding:10px; border-radius:5px;">
          ${summaryHtml}
        </div>
        <div style="margin-top:10px; font-weight:bold; text-align:right;">Total Amount: $${cartTotal.toFixed(
          2
        )}</div>
        <div style="margin-top:5px; font-style:italic; text-align:right;">
          Payment Method: ${
            paymentMethod === "cash"
              ? "Cash/Manual"
              : paymentMethod === "upi"
              ? `UPI (${upiId})`
              : `Card (${cardNumber.slice(-4)})`
          }
        </div>
      `,
      width: "90%",
      showCloseButton: true,
    });

    setCart([]);
    setUpiId("");
    setCardNumber("");
    setCardName("");
    setExpiry("");
    setCvv("");
  };

  return (
    <div className="p-4 pt-24 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <p className="text-center text-gray-700 text-lg">
          Your cart is empty. Add some products to proceed.
        </p>
      ) : (
        <div className="bg-gray-50 p-4 rounded shadow overflow-x-auto">
          <table className="w-full text-left table-auto">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-2">Product</th>
                <th className="p-2">Quantity</th>
                <th className="p-2">Price</th>
                <th className="p-2">Subtotal</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="p-2 font-semibold">{item.title}</td>
                  <td className="p-2 flex items-center gap-2">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="px-2 py-1 bg-gray-200 rounded"
                    >
                      <FaMinus size={12} />
                    </button>
                    {item.quantity}
                    <button
                      onClick={() => increaseQty(item.id)}
                      disabled={item.quantity >= 5}
                      className="px-2 py-1 bg-gray-200 rounded disabled:opacity-50"
                    >
                      <FaPlus size={12} />
                    </button>
                  </td>
                  <td className="p-2">${item.price.toFixed(2)}</td>
                  <td className="p-2 font-bold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </td>
                  <td className="p-2 text-center">
                    <button
                      onClick={() => deleteItem(item.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Payment Method Selection */}
          <div className="mt-6">
            <h2 className="text-xl font-bold mb-2">Select Payment Method:</h2>
            <div className="flex gap-4 mb-4">
              <button
                className={`px-4 py-2 rounded ${
                  paymentMethod === "cash" ? "bg-green-600 text-white" : "bg-gray-200"
                }`}
                onClick={() => setPaymentMethod("cash")}
              >
                Cash
              </button>
              <button
                className={`px-4 py-2 rounded ${
                  paymentMethod === "upi" ? "bg-green-600 text-white" : "bg-gray-200"
                }`}
                onClick={() => setPaymentMethod("upi")}
              >
                UPI
              </button>
              <button
                className={`px-4 py-2 rounded ${
                  paymentMethod === "card" ? "bg-green-600 text-white" : "bg-gray-200"
                }`}
                onClick={() => setPaymentMethod("card")}
              >
                Card
              </button>
            </div>

            {paymentMethod === "upi" && (
              <input
                type="text"
                placeholder="Enter UPI ID"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="border p-2 rounded w-full mb-3"
              />
            )}

            {paymentMethod === "card" && (
              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  placeholder="Card Number"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="border p-2 rounded w-full"
                />
                <input
                  type="text"
                  placeholder="Cardholder Name"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  className="border p-2 rounded w-full"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    className="border p-2 rounded w-1/2"
                  />
                  <input
                    type="text"
                    placeholder="CVV"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    className="border p-2 rounded w-1/2"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center mt-6">
            <p className="text-xl font-bold">Total: ${cartTotal.toFixed(2)}</p>
            <button
              onClick={handleCheckout}
              className="mt-3 md:mt-0 px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Payment;
