import React, { useEffect, useState } from "react";
import API from "../api/axios";

function UserOrders() {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const user = localStorage.getItem("user");
  const userId = JSON.parse(user).id;

  // ✅ Fetch orders for the logged-in user
  const fetchUserOrders = async () => {
    try {
      const response = await API.get(`/orders/${userId}`);
      setOrders(response.data.orders);
      setFilteredOrders(response.data.orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
      alert("Failed to fetch your orders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserOrders();
  }, []);

  console.log(orders);

  // ✅ Search orders by product name
  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearch(value);
    const filtered = orders.filter((order) =>
      order.items.some((item) =>
        item.productId?.name?.toLowerCase().includes(value)
      )
    );
    setFilteredOrders(filtered);
  };

  // ✅ Filter orders by status
  const handleStatusFilter = (e) => {
    const value = e.target.value;
    setStatusFilter(value);
    if (value === "") setFilteredOrders(orders);
    else setFilteredOrders(orders.filter((o) => o.status === value));
  };

  // ✅ Modal controls
  const openOrderModal = (order) => setSelectedOrder(order);
  const closeModal = () => setSelectedOrder(null);

  if (loading)
    return (
      <div className="p-6 text-center text-gray-600 text-lg">
        Loading your orders...
      </div>
    );

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">My Orders</h1>

      {/* 🔍 Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-4">
        <input
          type="text"
          value={search}
          onChange={handleSearch}
          placeholder="Search by product name..."
          className="border p-2 rounded w-full sm:w-1/3"
        />

        <select
          value={statusFilter}
          onChange={handleStatusFilter}
          className="border p-2 rounded bg-gray-100 w-full sm:w-1/4"
        >
          <option value="">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Processing">Processing</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {/* 📋 Orders Table */}
      <div className="overflow-x-auto shadow-md rounded bg-white">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr className="text-center">
              <th className="p-2">#</th>
              <th className="p-2">Items</th>
              <th className="p-2">Total</th>
              <th className="p-2">Status</th>
              <th className="p-2">Date</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order, index) => (
                <tr
                  key={order._id}
                  className="border-b text-center hover:bg-gray-50 transition"
                >
                  <td className="p-2">{index + 1}</td>
                  <td className="p-2 text-left">
                    {order.items.map((item, i) => (
                      <div key={i} className="text-gray-700">
                        {item.productId?.name} × {item.quantity}
                      </div>
                    ))}
                  </td>
                  <td className="p-2 font-semibold">${order.total}</td>
                  <td className="p-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        order.status === "Pending"
                          ? "bg-yellow-200 text-yellow-800"
                          : order.status === "Processing"
                          ? "bg-blue-200 text-blue-800"
                          : order.status === "Completed"
                          ? "bg-green-200 text-green-800"
                          : "bg-red-200 text-red-800"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="p-2 text-gray-600">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-2">
                    <button
                      onClick={() => openOrderModal(order)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="p-4 text-center text-gray-500">
                  You haven’t placed any orders yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 🪟 Modal for Viewing Order Details */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl p-6 relative animate-fadeIn">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-600 hover:text-black font-bold"
            >
              ×
            </button>

            <h2 className="text-2xl font-bold mb-4 text-center">
              Order Details
            </h2>

            <div className="space-y-3 text-sm text-gray-700">
              <div>
                <span className="font-semibold">Order ID:</span>{" "}
                {selectedOrder._id}
              </div>
              <div>
                <span className="font-semibold">Date:</span>{" "}
                {new Date(selectedOrder.createdAt).toLocaleString()}
              </div>
              <div>
                <span className="font-semibold">Status:</span>{" "}
                <span
                  className={`px-2 py-1 rounded text-xs ${
                    selectedOrder.status === "Pending"
                      ? "bg-yellow-200 text-yellow-800"
                      : selectedOrder.status === "Processing"
                      ? "bg-blue-200 text-blue-800"
                      : selectedOrder.status === "Completed"
                      ? "bg-green-200 text-green-800"
                      : "bg-red-200 text-red-800"
                  }`}
                >
                  {selectedOrder.status}
                </span>
              </div>
            </div>

            <h3 className="font-semibold text-lg mt-4 mb-2">Items</h3>
            <table className="w-full border text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="p-2">Product</th>
                  <th className="p-2">Quantity</th>
                  <th className="p-2">Price</th>
                  <th className="p-2">Total</th>
                </tr>
              </thead>
              <tbody>
                {selectedOrder.items.map((item, i) => (
                  <tr key={i} className="border-b text-center">
                    <td className="p-2">{item.productId?.name}</td>
                    <td className="p-2">{item.quantity}</td>
                    <td className="p-2">${item.price}</td>
                    <td className="p-2">${item.quantity * item.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="text-right mt-4">
              <span className="font-bold text-lg">
                Total: ${selectedOrder.total}
              </span>
            </div>

            <div className="mt-4 text-center">
              <button
                onClick={closeModal}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserOrders;
