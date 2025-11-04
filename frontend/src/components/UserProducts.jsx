import React, { useEffect, useState } from "react";
import API from "../api/axios";

function UserProducts() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const activeUser = localStorage.getItem("user");
  const userId = JSON.parse(activeUser).id;

  // const userId = activeUser ? JSON.parse(user)._id : null;
  // Fetch products
  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data.products);
      setFilteredProducts(res.data.products);
    } catch (err) {
      console.error("Error fetching products:", err);
      alert("Error fetching products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle category filter
  const handleSelect = (e) => {
    const value = e.target.value;
    if (!value) setFilteredProducts(products);
    else setFilteredProducts(products.filter((p) => p.category._id === value));
  };

  // Handle search
  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setFilteredProducts(
      products.filter((p) => p.name.toLowerCase().includes(value))
    );
  };

  // Increase quantity
  const incrementQty = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item._id === product._id);
      if (existing) {
        if (existing.quantity < product.stock) {
          return prev.map((item) =>
            item._id === product._id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        } else {
          alert("Not enough stock!");
          return prev;
        }
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  // Decrease quantity
  const decrementQty = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item._id === product._id);
      if (!existing) return prev;
      if (existing.quantity === 1) {
        return prev.filter((item) => item._id !== product._id);
      }
      return prev.map((item) =>
        item._id === product._id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
    });
  };

  // Calculate total price
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Submit order
  const handlePlaceOrder = async () => {
    if (cart.length === 0) return alert("Your cart is empty!");

    const orderData = {
      items: cart.map((item) => ({
        productId: item._id,
        quantity: item.quantity,
        price: item.price,
      })),
      total: totalPrice,
      userId: userId,
    };

    try {
      const res = await API.post("/orders", orderData);
      alert(res.data.message || "Order placed successfully!");
      setCart([]);
    } catch (err) {
      console.error("Order Error:", err);
      alert(err.response?.data?.message || "Error placing order");
    }
  };

  // Helper: get cart qty for a specific product
  const getQty = (id) => {
    const item = cart.find((p) => p._id === id);
    return item ? item.quantity : 0;
  };

  return (
    <div className="py-2 px-6">
      <h1 className="font-bold text-xl mb-4">Products</h1>

      {/* Search + Filter */}
      <div className="flex justify-between items-center mb-4">
        <select
          onChange={handleSelect}
          className="border p-2 bg-gray-300 cursor-pointer text-gray-900 rounded px-4"
        >
          <option value="">Search by Category...</option>
          {products.map((p) => (
            <option key={p._id} value={p.category._id}>
              {p.category.name}
            </option>
          ))}
        </select>
        <input
          type="text"
          onChange={handleSearch}
          className="bg-gray-300 w-65 ml-2 p-2 rounded shadow-lg text-gray-800"
          placeholder="Search Products..."
        />
      </div>

      {/* Product Table */}
      <div className="overflow-x-auto shadow-md rounded">
        <table className="w-full bg-white">
          <thead className="text-center border-b-2 border-gray-300 bg-gray-50">
            <tr>
              <th className="p-2">#</th>
              <th className="p-2">Name</th>
              <th className="p-2">Description</th>
              <th className="p-2">Category</th>
              <th className="p-2">Price</th>
              <th className="p-2">Stock</th>
              <th className="p-2">Quantity</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((p, i) => (
              <tr key={p._id} className="border-b text-center">
                <td className="p-2">{i + 1}</td>
                <td className="p-2">{p.name}</td>
                <td className="p-2">{p.description}</td>
                <td className="p-2">{p.category.name}</td>
                <td className="p-2">${p.price}</td>
                <td>
                  <div
                    className={`${
                      p.stock < 10 ? "bg-red-400" : "bg-green-400"
                    } text-white px-2 rounded-xl`}
                  >
                    {p.stock}
                  </div>
                </td>
                <td className="p-2 flex justify-center items-center gap-2">
                  <button
                    onClick={() => decrementQty(p)}
                    className="bg-gray-300 px-2 rounded text-lg font-bold"
                  >
                    −
                  </button>
                  <span>{getQty(p._id)}</span>
                  <button
                    onClick={() => incrementQty(p)}
                    className="bg-blue-500 px-2 rounded text-lg font-bold text-white"
                  >
                    +
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredProducts.length === 0 && (
          <div className="text-center p-4 text-gray-500">
            No products found.
          </div>
        )}
      </div>

      {/* Cart summary */}
      {cart.length > 0 && (
        <div className="mt-6 bg-gray-50 p-4 rounded shadow-md">
          <h2 className="font-bold text-lg mb-2">🛒 Your Cart</h2>
          <table className="w-full text-center border">
            <thead className="bg-gray-200">
              <tr>
                <th>Product</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item._id}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>${item.price}</td>
                  <td>${item.price * item.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex justify-between items-center mt-4">
            <h3 className="text-lg font-semibold">
              Total: ${totalPrice.toFixed(2)}
            </h3>
            <button
              onClick={handlePlaceOrder}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Place Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserProducts;
