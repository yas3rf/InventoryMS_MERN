import { React, useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import { useAuth } from "../context/AuthContext.jsx";
import API from "../api/axios.js";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await API.post("/auth/login", {
        email,
        password,
      });
      if (response.data.success) {
        login(response.data.user, response.data.token);
        if (response.data.user.role === "admin") {
          navigate("/admin-dashboard");
        } else {
          navigate("/user-dashboard");
        }
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      if (error.response) {
        setError(error.response?.data?.message || "Login failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center h-screen justify-center bg-gradient-to-b from-blue-500 from-50% to-gray-300 to-50% space-y-6">
      <h2 className="text-4xl text-white">Inventory Management System</h2>
      <div className="shadow-2xl p-6 w-100 bg-white ">
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-900">Email:</label>
            <input
              className="w-full px-3 py-2 shadow-lg bg-gray-200 text-gray-700"
              type="text"
              id="email"
              name="email"
              required
              placeholder="Enter Email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-900">Password:</label>
            <input
              className="w-full px-3 py-2 shadow-lg bg-gray-200 text-gray-700"
              type="password"
              id="password"
              name="password"
              required
              placeholder="Enter Password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="mb-4">
            <button
              className="w-full bg-blue-500 text-white py-2 hover:bg-blue-700 hover:cursor-pointer"
              type="submit"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default Login;
