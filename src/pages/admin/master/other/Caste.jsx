import { useState } from "react";
import { useCaste } from "../../../../context/CasteContext";

export default function Caste() {
  const { caste, setCaste } = useCaste();
  const [value, setValue] = useState("");
  const [editId, setEditId] = useState(null);

  const handleSave = () => {
    const trimmed = value.trim();
    if (!trimmed) return;

    // ✅ Prevent duplicates
    const duplicate = caste.some(
      c => c.name.toLowerCase() === trimmed.toLowerCase() && c.id !== editId
    );
    if (duplicate) {
      alert("This caste already exists!");
      return;
    }

    if (editId) {
      setCaste(prev =>
        prev.map(c => (c.id === editId ? { ...c, name: trimmed } : c))
      );
      setEditId(null);
    } else {
      setCaste(prev => [...prev, { id: Date.now(), name: trimmed }]);
    }

    setValue("");
  };

  const handleEdit = (c) => {
    setValue(c.name);
    setEditId(c.id);
  };

  const handleDelete = (id) => {
    setCaste(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">Caste</h3>

      {/* INPUT + BUTTON */}
      <div className="flex gap-2 mb-4">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter caste"
          className="border px-3 py-2 rounded w-full"
        />

        <button
          type="button"
          onClick={handleSave}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {editId ? "Update" : "Add"}
        </button>
      </div>

      {/* TABLE */}
      <table className="w-full border text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="w-2/3 border px-3 py-2 text-left">Caste</th>
            <th className="w-1/3 border px-3 py-2 w-32">Action</th>
          </tr>
        </thead>

        <tbody>
          {caste.map(c => (
            <tr
              key={c.id}
              className={c.id % 2 === 0 ? "bg-blue-50" : "bg-white"}
            >
              <td className="text-center border px-3 py-2">{c.name}</td>
              <td className="flex gap-2 border px-3 py-2 justify-center">
                <button
                  onClick={() => handleEdit(c)}
                  className="bg-green-600 text-white px-2 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(c.id)}
                  className="bg-red-600 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {!caste.length && (
            <tr>
              <td colSpan="2" className="text-center py-4 text-gray-400">
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
