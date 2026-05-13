import { useState } from "react";
import { useReligion } from "../../../../context/ReligionContext";

export default function Religion() {
  const { religion, setReligion } = useReligion();
  const [value, setValue] = useState("");
  const [editId, setEditId] = useState(null);

  const handleSave = () => {
    const trimmed = value.trim();
    if (!trimmed) return;

    // ✅ Prevent duplicates
    const duplicate = religion.some(
      r => r.name.toLowerCase() === trimmed.toLowerCase() && r.id !== editId
    );
    if (duplicate) {
      alert("This religion already exists!");
      return;
    }

    if (editId) {
      setReligion(prev =>
        prev.map(r => (r.id === editId ? { ...r, name: trimmed } : r))
      );
      setEditId(null);
    } else {
      setReligion(prev => [...prev, { id: Date.now(), name: trimmed }]);
    }

    setValue("");
  };

  const handleEdit = (r) => {
    setValue(r.name);
    setEditId(r.id);
  };

  const handleDelete = (id) => {
    setReligion(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">Religion</h3>

      {/* INPUT + BUTTON */}
      <div className="flex gap-2 mb-4">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter religion"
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
            <th className="border px-3 py-2 text-left">Religion</th>
            <th className="border px-3 py-2 w-32 text-center">Action</th>
          </tr>
        </thead>

        <tbody>
          {religion.map(r => (
            <tr key={r.id} className={r.id % 2 === 0 ? "bg-blue-50" : "bg-white"}>
              <td className="border px-3 py-2">{r.name}</td>
              <td className="flex gap-2 border px-3 py-2 justify-center">
                <button
                  onClick={() => handleEdit(r)}
                  className="bg-green-600 text-white px-2 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(r.id)}
                  className="bg-red-600 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {!religion.length && (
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
