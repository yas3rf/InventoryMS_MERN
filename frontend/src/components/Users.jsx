import React, { useEffect, useState } from "react";
import API from "../api/axios.js";
import { FaPen, FaTrash } from "react-icons/fa";

function Users() {
  const [addEditModalOpen, setAddEditModalOpen] = useState(false);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    address: "",
  });
  const [users, setUsers] = useState([]);
  const [refreshData, setRefreshData] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [filteredUsers, setFilteredUsers] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await API.post("/users", newUser);

      setRefreshData(!refreshData);
      setAddEditModalOpen(false);
      alert("User created successfully");
    } catch (error) {
      console.error("Error creating user:", error);
      alert("Failed to create user. Please try again.");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [refreshData]);
  const fetchUsers = async () => {
    try {
      const response = await API.get("/users");
      if (response.data.success) {
        setUsers(response.data.users);
        setFilteredUsers(response.data.users);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
      alert("Failed to fetch users. Please try again.");
    }
  };

  const handleSearch = (e) => {
    setFilteredUsers(
      users.filter((user) =>
        user.name.toLowerCase().includes(e.target.value.toLowerCase())
      )
    );
  };

  console.log(users);
  const handleDelete = async (id) => {
    try {
      const response = await API.delete(`/users/${id}`);
      if (response.data.success) {
        setRefreshData(!refreshData);
        alert("User deleted successfully");
      }
    } catch (error) {
      console.error("Error deleting user:", error);
      alert("Failed to delete user. Please try again.");
    }
  };

  return (
    <div className="bg-gray-100 p-2 h-screen">
      {/* Header */}
      <div className="flex flex-row justify-between items-center p-4">
        <input
          onChange={handleSearch}
          type="text"
          className="bg-gray-300 w-65 ml-2 p-2 rounded shadow-lg text-gray-500"
          placeholder="Search Users..."
        />
        <h1 className="font-bold text-xl ">Users</h1>
        <button
          onClick={() => {
            setEditUser(null);
            setNewUser({
              name: "",
              email: "",
              password: "",
              role: "",
              address: "",
            });
            setAddEditModalOpen(true);
          }}
          className="bg-blue-400 p-2 rounded shadow-lg cursor-pointer"
        >
          Add User
        </button>
      </div>

      {addEditModalOpen && (
        <div className="fixed top-0 left-0 w-full h-full bg-black/50 flex justify-center items-center">
          <div className="relative bg-white p-6 rounded shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">
              {editUser ? "Edit User" : "Add User"}
            </h2>

            <button
              className="absolute top-4 right-4 font-bold cursor-pointer text-lg"
              onClick={() => setAddEditModalOpen(false)}
            >
              X
            </button>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4">
              <input
                type="text"
                placeholder="User Name"
                className="border p-2 bg-white rounded px-4"
                onChange={(e) =>
                  setNewUser({ ...newUser, name: e.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="Email"
                className="border p-2 bg-white rounded px-4"
                onChange={(e) =>
                  setNewUser({
                    ...newUser,
                    email: e.target.value,
                  })
                }
              />
              <input
                type="password"
                placeholder="Password"
                className="border p-2 bg-white rounded px-4"
                onChange={(e) =>
                  setNewUser({
                    ...newUser,
                    password: e.target.value,
                  })
                }
              />
              <input
                type="text"
                placeholder="Address"
                className="border p-2 bg-white rounded px-4"
                onChange={(e) =>
                  setNewUser({
                    ...newUser,
                    address: e.target.value,
                  })
                }
              />

              <select
                onChange={(e) =>
                  setNewUser({ ...newUser, role: e.target.value })
                }
                className="border p-2 bg-white rounded px-4"
              >
                <option value="">Select Role</option>
                <option value="admin">Admin</option>
                <option value="user">User</option>
              </select>

              <div className="flex justify-between">
                <button
                  type="submit"
                  className="p-2 bg-blue-500 text-white rounded cursor-pointer w-full mr-2"
                >
                  {editUser ? "Update" : "Save"}
                </button>
                <button
                  type="button"
                  onClick={() => setAddEditModalOpen(false)}
                  className="p-2 bg-gray-400 text-white rounded cursor-pointer w-full ml-2"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ✅ Users Table */}
      <div className="p-4">
        <table className="w-full bg-white rounded shadow-md">
          <thead className="text-center border-b-2 border-gray-300 bg-gray-50">
            <tr>
              <th className="p-2">#</th>
              <th className="p-2">User Name</th>
              <th className="p-2">Email</th>
              <th className="p-2">Address</th>
              <th className="p-2">Role</th>
              <th className="p-2 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user, index) => (
              <tr
                key={user._id}
                className="border-b hover:bg-gray-200 text-center"
              >
                <td className="p-2">{index + 1}</td>
                <td className="p-2">{user.name}</td>
                <td className="p-2">{user.email}</td>
                <td className="p-2">{user.address}</td>
                <td
                  className={
                    user.role === "admin"
                      ? "p-2 text-green-500 font-bold"
                      : "p-2 text-blue-500 font-bold"
                  }
                >
                  {user.role}
                </td>
                <td className="p-2 flex justify-center gap-2">
                  <button
                    onClick={() => handleDelete(user._id)}
                    className="text-red-400 p-1 rounded shadow-lg cursor-pointer"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredUsers.length === 0 && (
          <div className="text-center p-4 text-gray-500">No users found.</div>
        )}
      </div>
    </div>
  );
}

export default Users;
