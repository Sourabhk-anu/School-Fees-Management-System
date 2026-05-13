// src/components/DataTable.tsx
import { useState } from "react";

export default function DataTable({ title, columns, initialData = [] }) {
  const [data, setData] = useState(initialData);
  const [formData, setFormData] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  const handleAdd = () => {
    setFormData({});
    setIsEdit(false);
    setIsModalOpen(true);
  };

  const handleEdit = (row) => {
    setFormData(row);
    setIsEdit(true);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    setData(data.filter((item) => item.id !== id));
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEdit) {
      setData(data.map((item) => (item.id === formData.id ? formData : item)));
    } else {
      setData([...data, { ...formData, id: Date.now() }]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="bg-white p-6 rounded shadow mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">{title}</h2>
        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          + Add {title}
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border text-sm">
          <thead className="bg-gray-100">
            <tr>
              {columns.map((col) => (
                <th key={col.key} className="border px-3 py-2 text-left">{col.label}</th>
              ))}
              <th className="border px-3 py-2 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.id} className="text-left">
                {columns.map((col) => (
                  <td key={col.key} className="border px-3 py-2">{row[col.key]}</td>
                ))}
                <td className="border px-3 py-2 text-center">
                  <button
                    onClick={() => handleEdit(row)}
                    className="bg-green-500 text-white px-2 py-1 rounded mr-1 hover:bg-green-600 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(row.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded w-full max-w-xl">
            <h3 className="text-lg font-semibold mb-4">{isEdit ? `Edit ${title}` : `Add ${title}`}</h3>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {columns.map((col) => (
                <input
                  key={col.key}
                  name={col.key}
                  placeholder={col.label}
                  value={formData[col.key] || ""}
                  onChange={handleChange}
                  className="border px-3 py-2 rounded w-full"
                  required
                />
              ))}

              <div className="md:col-span-2 flex justify-end gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border rounded hover:bg-gray-100 transition"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                  {isEdit ? "Update" : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
