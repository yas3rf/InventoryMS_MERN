import React, { useEffect, useRef, useState } from "react";
import { FaPen, FaTrash } from "react-icons/fa";
import API from "../api/axios";

function Suppliers() {
  const [addEditModalOpen, setAddEditModalOpen] = useState(false);
  const [editSupplier, setEditSupplier] = useState(null);
  const [suppliers, setSuppliers] = useState([]);
  const [refreshData, setRefreshData] = useState(false);
  const [newSupplier, setNewSupplier] = useState({
    name: "",
    phone: "",
    address: "",
    notes: "",
  });
  const [filteredSuppliers, setFilteredSuppliers] = useState([]);

  const handleSearch = (e) => {
    setFilteredSuppliers(
      suppliers.filter((supplier) =>
        supplier.name.toLowerCase().includes(e.target.value.toLowerCase())
      )
    );
  };

  useEffect(() => {
    fetchSuppliers();
  }, [refreshData]);

  const fetchSuppliers = async () => {
    try {
      const response = await API.get("/suppliers");
      setSuppliers(response.data.suppliers);
      setFilteredSuppliers(response.data.suppliers);
    } catch (error) {
      console.error("Error fetching suppliers:", error);
      alert("Error fetching suppliers");
    }
  };

  // ✅ Handle Add / Edit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editSupplier) {
        // Update existing supplier
        await API.put(`/suppliers/${editSupplier}`, newSupplier);
        alert("Supplier updated successfully");
      } else {
        // Add new supplier
        await API.post("/suppliers", newSupplier);
        alert("Supplier added successfully");
      }

      setAddEditModalOpen(false);
      setEditSupplier(null);
      setNewSupplier({ name: "", phone: "", address: "", notes: "" });
      setRefreshData((prev) => !prev);
    } catch (error) {
      console.error("Error saving supplier:", error);
      alert("Error saving supplier");
    }
  };

  // ✅ Handle Delete
  const handleDelete = async (supplierId) => {
    if (!window.confirm("Are you sure you want to delete this supplier?"))
      return;
    try {
      await API.delete(`/suppliers/${supplierId}`);
      setRefreshData((prev) => !prev);
      alert("Supplier deleted successfully");
    } catch (error) {
      console.error("Error deleting supplier:", error);
      alert("Error deleting supplier");
    }
  };

  // ✅ Handle Edit Click
  const handleEditClick = (supplier) => {
    setEditSupplier(supplier._id);
    setNewSupplier({
      name: supplier.name,
      phone: supplier.phone,
      address: supplier.address,
      notes: supplier.notes || "",
    });
    setAddEditModalOpen(true);
  };

  return (
    <div className="bg-gray-100 p-2 h-screen">
      {/* Header */}
      <h1 className="font-bold ml-5 text-xl ">Suppliers</h1>
      <div className="flex flex-row justify-between items-center p-4">
        <input
          onChange={handleSearch}
          type="text"
          className="bg-gray-300 w-65 ml-2 p-2 rounded shadow-lg text-gray-800"
          placeholder="Search Suppliers..."
        />
        <button
          onClick={() => {
            setEditSupplier(null);
            setNewSupplier({ name: "", phone: "", address: "", notes: "" });
            setAddEditModalOpen(true);
          }}
          className="bg-blue-400 p-2 rounded shadow-lg w-30 cursor-pointer"
        >
          Add New
        </button>
      </div>

      {/* ✅ Add/Edit Modal */}
      {addEditModalOpen && (
        <div className="fixed top-0 left-0 w-full h-full bg-black/50 flex justify-center items-center">
          <div className="relative bg-white p-4 rounded shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">
              {editSupplier ? "Edit Supplier" : "Add Supplier"}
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
                placeholder="Supplier Name"
                value={newSupplier.name}
                className="border p-2 bg-white rounded px-4"
                onChange={(e) =>
                  setNewSupplier({ ...newSupplier, name: e.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="Supplier Phone"
                value={newSupplier.phone}
                className="border p-2 bg-white rounded px-4"
                onChange={(e) =>
                  setNewSupplier({ ...newSupplier, phone: e.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="Supplier Address"
                value={newSupplier.address}
                className="border p-2 bg-white rounded px-4"
                onChange={(e) =>
                  setNewSupplier({ ...newSupplier, address: e.target.value })
                }
              />
              <input
                type="text"
                placeholder="Notes"
                value={newSupplier.notes}
                className="border p-2 bg-white rounded px-4"
                onChange={(e) =>
                  setNewSupplier({ ...newSupplier, notes: e.target.value })
                }
              />

              <div className="flex justify-between">
                <button
                  type="submit"
                  className="p-2 bg-blue-500 text-white rounded cursor-pointer w-full mr-2"
                >
                  {editSupplier ? "Update" : "Save"}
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

      {/* ✅ Suppliers Table */}
      <hr className="mt-4 text-gray-400" />
      <div className="p-2">
        <table className="w-full bg-white rounded shadow-md">
          <thead className="text-center border-b-2 border-gray-300 bg-gray-50">
            <tr>
              <th className="p-2">#</th>
              <th className="p-2">Name</th>
              <th className="p-2">Phone</th>
              <th className="p-2">Address</th>
              <th className="p-2">Notes</th>
              <th className="p-2 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredSuppliers.map((s, index) => (
              <tr
                key={s._id}
                className="border-b hover:bg-gray-200 text-center"
              >
                <td className="p-2">{index + 1}</td>
                <td className="p-2">{s.name}</td>
                <td className="p-2">{s.phone}</td>
                <td className="p-2">{s.address}</td>
                <td className="p-2">{s.notes || "-"}</td>
                <td className="p-2 flex justify-center gap-2">
                  <button
                    onClick={() => handleEditClick(s)}
                    className="text-green-400 p-1 rounded shadow-lg cursor-pointer"
                  >
                    <FaPen />
                  </button>
                  <button
                    onClick={() => handleDelete(s._id)}
                    className="text-red-400 p-1 rounded shadow-lg cursor-pointer"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredSuppliers.length === 0 && (
          <div className="text-center p-4 text-gray-500">
            No suppliers found.
          </div>
        )}
      </div>
    </div>
  );
}

export default Suppliers;
