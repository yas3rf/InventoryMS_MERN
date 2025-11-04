import React, { useEffect, useState, useRef } from "react";
import { FaPen, FaTrash } from "react-icons/fa";
import API from "../api/axios";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [addEditModalOpen, setAddEditModalOpen] = useState(false);
  const [editCategory, setEditCategory] = useState(null);
  const [refreshData, setRefreshData] = useState(false);
  const [newCategory, setNewCategory] = useState({
    name: "",
    description: "",
  });
  const nameInputRef = useRef(null);
  const [filteredCategories, setFilteredCategories] = useState([]);

  const handleSearch = (e) => {
    setFilteredCategories(
      categories.filter((category) =>
        category.name.toLowerCase().includes(e.target.value.toLowerCase())
      )
    );
  };

  useEffect(() => {
    fetchCategories();
  }, [refreshData]);
  useEffect(() => {
    if (addEditModalOpen && nameInputRef.current) {
      nameInputRef.current.focus();
    }
  }, [addEditModalOpen]);

  // ✅ Fetch Categories
  const fetchCategories = async () => {
    try {
      const response = await API.get("/categories", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setCategories(response.data.categories);
      setFilteredCategories(response.data.categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      alert("Error fetching categories");
    }
  };

  // ✅ Handle Add / Edit Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editCategory) {
        await API.put(`/categories/${editCategory}`, newCategory, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        alert("Category updated successfully");
      } else {
        await API.post("/categories", newCategory, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        alert("Category added successfully");
      }

      setAddEditModalOpen(false);
      setEditCategory(null);
      setNewCategory({ name: "", description: "" });
      setRefreshData((prev) => !prev);
    } catch (error) {
      console.error("Error saving category:", error);
      alert("Error saving category");
    }
  };

  // ✅ Handle Delete
  const handleDelete = async (categoryId) => {
    if (!window.confirm("Are you sure you want to delete this category?"))
      return;
    try {
      await API.delete(`/categories/${categoryId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      alert("Category deleted successfully");
      setRefreshData((prev) => !prev);
    } catch (error) {
      console.error("Error deleting category:", error);
      alert("Error deleting category");
    }
  };

  // ✅ Handle Edit Click
  const handleEditClick = (category) => {
    setEditCategory(category._id);
    setNewCategory({
      name: category.name,
      description: category.description || "",
    });
    setAddEditModalOpen(true);
  };

  return (
    <div className="bg-gray-100 p-2 h-screen">
      {/* Header */}
      <div className="flex flex-row justify-between items-center p-4">
        <input
          onChange={handleSearch}
          type="text"
          className="bg-gray-300 w-65 ml-2 p-2 rounded shadow-lg text-gray-500"
          placeholder="Search Categories..."
        />
        <h1 className="font-bold text-xl ">Categories</h1>
        <button
          onClick={() => {
            setEditCategory(null);
            setNewCategory({ name: "", description: "" });
            setAddEditModalOpen(true);
          }}
          className="bg-blue-400 p-2 rounded shadow-lg cursor-pointer"
        >
          Add New
        </button>
      </div>

      {/* ✅ Add/Edit Modal */}
      {addEditModalOpen && (
        <div className="fixed top-0 left-0 w-full h-full bg-black/50 flex justify-center items-center">
          <div className="relative bg-white p-6 rounded shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">
              {editCategory ? "Edit Category" : "Add Category"}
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
                ref={nameInputRef}
                placeholder="Category Name"
                value={newCategory.name}
                className="border p-2 bg-white rounded px-4"
                onChange={(e) =>
                  setNewCategory({ ...newCategory, name: e.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="Category Description"
                value={newCategory.description}
                className="border p-2 bg-white rounded px-4"
                onChange={(e) =>
                  setNewCategory({
                    ...newCategory,
                    description: e.target.value,
                  })
                }
              />

              <div className="flex justify-between">
                <button
                  type="submit"
                  className="p-2 bg-blue-500 text-white rounded cursor-pointer w-full mr-2"
                >
                  {editCategory ? "Update" : "Save"}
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

      {/* ✅ Categories Table */}
      <div className="p-4">
        <table className="w-full bg-white rounded shadow-md">
          <thead className="text-center border-b-2 border-gray-300 bg-gray-50">
            <tr>
              <th className="p-2">#</th>
              <th className="p-2">Category Name</th>
              <th className="p-2">Description</th>
              <th className="p-2 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCategories.map((c, index) => (
              <tr
                key={c._id}
                className="border-b hover:bg-gray-200 text-center"
              >
                <td className="p-2">{index + 1}</td>
                <td className="p-2">{c.name}</td>
                <td className="p-2">{c.description || "-"}</td>
                <td className="p-2 flex justify-center gap-2">
                  <button
                    onClick={() => handleEditClick(c)}
                    className="text-green-400 p-1 rounded shadow-lg cursor-pointer"
                  >
                    <FaPen />
                  </button>
                  <button
                    onClick={() => handleDelete(c._id)}
                    className="text-red-400 p-1 rounded shadow-lg cursor-pointer"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredCategories.length === 0 && (
          <div className="text-center p-4 text-gray-500">
            No categories found.
          </div>
        )}
      </div>
    </div>
  );
}

export default Categories;
