import React, { useState, useRef } from "react";
import { useEffect } from "react";
import API from "../api/axios";
import { FaPen, FaTrash } from "react-icons/fa";

function Products() {
  const [addEditModalOpen, setAddEditModalOpen] = useState(false);
  const [productsData, setProductsData] = useState([]);
  const [editProduct, setEditProduct] = useState(null);
  const [refreshData, setRefreshData] = useState(false);
  const [suppliers, setSuppliers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    category: "",
    supplier: "",
    price: 0,
    stock: 0,
  });
  const nameInputRef = useRef(null);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const handleSearch = (e) => {
    setFilteredProducts(
      productsData.filter((product) =>
        product.name.toLowerCase().includes(e.target.value.toLowerCase())
      )
    );
  };

  useEffect(() => {
    // Fetch products from API
    fetchSuppliers();
    fetchCategories();
    fetchProducts();
  }, [refreshData]);

  const fetchCategories = async () => {
    try {
      const response = await API.get("/categories");
      setCategories(response.data.categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      alert(error.data?.message || "Error fetching categories");
    }
  };
  console.log(newProduct);
  const fetchSuppliers = async () => {
    try {
      const response = await API.get("/suppliers");
      setSuppliers(response.data.suppliers);
    } catch (error) {
      console.error("Error fetching suppliers:", error);
      alert(error.data?.message || "Error fetching suppliers");
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await API.get("/products");
      setProductsData(response.data.products);
      setFilteredProducts(response.data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
      alert(error.data?.message || "Error fetching products");
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editProduct) {
        // Update existing product
        await API.put(`/products/${editProduct}`, newProduct);
        alert("Product updated successfully");
      } else {
        // Add new product
        await API.post("/products", newProduct);
        alert("Product added successfully");
      }
    } catch (error) {
      console.error("Error saving product:", error.response.data?.message);
      alert(error.response.data?.message || "Error saving product");
    }
    setAddEditModalOpen(false);
    setEditProduct(null);
    setNewProduct({
      name: "",
      description: "",
      category: "",
      supplier: "",
      price: 0,
      stock: 0,
    });
    setRefreshData((prev) => !prev);
  };

  const handleDelete = async (productId) => {
    try {
      await API.delete(`/products/${productId}`);
      alert("Product deleted successfully");
      setRefreshData((prev) => !prev);
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Error deleting product");
    }
  };

  const handleEditClick = (product) => {
    setEditProduct(product._id);
    setAddEditModalOpen(true);
    setNewProduct({
      name: product.name,
      description: product.description,
      category: product.category,
      supplier: product.supplier,
      price: product.price,
      stock: product.stock,
    });
  };
  return (
    <div className="bg-gray-100 p-2 h-screen">
      {/* Header */}
      <h1 className="font-bold ml-5 text-xl ">Products</h1>
      <div className="flex flex-row justify-between items-center p-4">
        <input
          onChange={handleSearch}
          type="text"
          className="bg-gray-300 w-65 ml-2 p-2 rounded shadow-lg text-gray-800"
          placeholder="Search Products..."
        />
        <button
          onClick={() => {
            setEditProduct(null);
            setNewProduct({
              name: "",
              description: "",
              category: "",
              supplier: "",
              price: "",
              stock: "",
            });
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
          <div className="relative bg-white p-4 rounded shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">
              {editProduct ? "Edit Product" : "Add Product"}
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
                placeholder="Product Name"
                value={newProduct.name}
                className="border p-2 bg-white text-gray-900 rounded px-4"
                onChange={(e) =>
                  setNewProduct({ ...newProduct, name: e.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="Description"
                value={newProduct.description}
                className="border p-2 bg-white text-gray-900 rounded px-4"
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    description: e.target.value,
                  })
                }
              />

              <select
                value={newProduct.category}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, category: e.target.value })
                }
                className="border p-2 bg-white text-gray-900 rounded px-4"
              >
                <option value="" disabled>
                  Select Category
                </option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>

              <select
                value={newProduct.supplier}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, supplier: e.target.value })
                }
                className="border p-2 bg-white text-gray-900 rounded px-4"
              >
                <option value="" disabled>
                  Select Supplier
                </option>
                {suppliers.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.name}
                  </option>
                ))}
              </select>

              <input
                type="number"
                value={newProduct.price}
                placeholder="Price"
                className="border text-gray-900 p-2 bg-white rounded px-4"
                onChange={(e) =>
                  setNewProduct({ ...newProduct, price: e.target.value })
                }
              />
              <input
                type="number"
                placeholder="Stock"
                value={newProduct.stock}
                className="border text-gray-900 p-2 bg-white rounded px-4"
                onChange={(e) =>
                  setNewProduct({ ...newProduct, stock: e.target.value })
                }
              />

              <div className="flex justify-between">
                <button
                  type="submit"
                  className="p-2 bg-blue-500 text-white rounded cursor-pointer w-full mr-2"
                >
                  {editProduct ? "Update" : "Save"}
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
      <div className="p-4">
        <table className="w-full bg-white rounded shadow-md">
          <thead className="text-center border-b-2 border-gray-300 bg-gray-50">
            <tr>
              <th className="p-2">#</th>
              <th className="p-2">Product Name</th>
              <th className="p-2">Description</th>
              <th className="p-2">Category</th>
              <th className="p-2">Supplier</th>
              <th className="p-2">Price</th>
              <th className="p-2">Stock</th>
              <th className="p-2 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((p, index) => (
              <tr
                key={p._id}
                className="border-b hover:bg-gray-200 text-center"
              >
                <td className="p-2">{index + 1}</td>
                <td className="p-2">{p.name}</td>
                <td className="p-2">{p.description || "-"}</td>
                <td className="p-2">{p.category.name}</td>
                <td className="p-2">{p.supplier.name}</td>
                <td className="p-2">{p.price}</td>
                <td>
                  <div
                    className={
                      p.stock < 10
                        ? "bg-red-400 rounded"
                        : "bg-green-400 rounded"
                    }
                  >
                    {p.stock}
                  </div>
                </td>

                <td className="p-2 flex justify-center gap-2">
                  <button
                    onClick={() => handleEditClick(p)}
                    className="text-green-400 p-1 rounded shadow-lg cursor-pointer"
                  >
                    <FaPen />
                  </button>
                  <button
                    onClick={() => handleDelete(p._id)}
                    className="text-red-400 p-1 rounded shadow-lg cursor-pointer"
                  >
                    <FaTrash />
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
    </div>
  );
}

export default Products;
