import React, { useEffect, useState } from "react";
import API from "../api/axios.js";

function Dash() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCategories: 0,
    totalSuppliers: 0,
    totalOrders: 0,
  });

  const [orders, setOrders] = useState([]); // ✅ separate state for recent orders

  // Fetch dashboard summary
  const fetchStats = async () => {
    try {
      const response = await API.get("/summary");
      setStats(response.data || response.data.data);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };

  console.log(orders);
  // Fetch recent orders
  const fetchRecentOrders = async () => {
    try {
      const response = await API.get("/orders");
      setOrders(response.data.orders);
    } catch (error) {
      console.error("Error fetching recent orders:", error);
    }
  };

  useEffect(() => {
    fetchStats();
    fetchRecentOrders();
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Admin Dashboard</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h2 className="text-gray-500 text-sm">Total Products</h2>
          <p className="text-3xl font-bold text-blue-600 mt-2">
            {stats.totalProducts}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h2 className="text-gray-500 text-sm">Total Categories</h2>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {stats.totalCategories}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h2 className="text-gray-500 text-sm">Total Suppliers</h2>
          <p className="text-3xl font-bold text-purple-600 mt-2">
            {stats.totalSuppliers}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h2 className="text-gray-500 text-sm">Total Orders</h2>
          <p className="text-3xl font-bold text-red-600 mt-2">
            {stats.totalOrders}
          </p>
        </div>
      </div>

      {/* Charts / Graph Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">
            Sales Overview
          </h2>
          <div className="h-64 flex items-center justify-center text-gray-400">
            📊 Chart coming soon
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">
            Top Selling Products
          </h2>
          <div className="h-64 flex items-center justify-center text-gray-400">
            📈 Data visualization here
          </div>
        </div>
      </div>

      {/* Recent Orders Section */}
      <div className="mt-8 bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Recent Orders
        </h2>

        <table className="w-full border-collapse">
          <thead className="bg-gray-100 text-gray-600 text-sm uppercase">
            <tr>
              <th className="p-3 text-left">#</th>
              <th className="p-3 text-left">User</th>
              <th className="p-3 text-left">Total</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.length > 0 ? (
              orders.map((order, index) => (
                <tr key={order._id} className="border-t text-gray-700">
                  <td className="p-3">{index + 1}</td>
                  <td className="p-3">{order.userId?.name || "N/A"}</td>
                  <td className="p-3">${order.total}</td>
                  <td
                    className={`p-3 font-medium ${
                      order.status === "Completed"
                        ? "text-green-600"
                        : order.status === "Pending"
                        ? "text-yellow-600"
                        : "text-red-600"
                    }`}
                  >
                    {order.status}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="p-4 text-center text-gray-500">
                  No recent orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dash;
