import { useState } from "react";
import { useArea } from '../../../../context/AreaContext'

export default function Area() {
  const {area, setArea} = useArea();
  const [value, setValue] = useState("");
  const [editId, setEditId] = useState(null);

  const handleSave = () => {
    const trimmed = value.trim();
    if (!trimmed) return;

    // ✅ DUPLICATE CHECK (case-insensitive)
    const isDuplicate = area.some(a =>
      a.name.toLowerCase() === trimmed.toLowerCase() &&
      a.id !== editId
    );

    if (isDuplicate) {
      alert("This area already exists!");
      return;
    }

    if (editId) {
      // UPDATE
      setArea(prev =>
        prev.map(a =>
          a.id === editId ? { ...a, name: trimmed } : a
        )
      );
      setEditId(null);
    } else {
      // ADD
      setArea(prev => [
        ...prev,
        { id: Date.now(), name: trimmed }
      ]);
    }

    setValue("");
  };

  const handleEdit = (area) => {
    setValue(area.name);
    setEditId(area.id);
  };

  const handleDelete = (id) => {
    setArea(prev => prev.filter(area => area.id !== id));
  };

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">Area</h3>

      {/* INPUT + BUTTON */}
      <div className="flex gap-2 mb-4">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter area"
          className="border px-3 py-2 rounded w-full"
        />

        {/* IMPORTANT: type="button" */}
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
            <th className="w-2/3 border px-3 py-2 text-left text-center">Name</th>
            <th className="w-1/3 border px-3 py-2 w-32 text-center">Action</th>
          </tr>
        </thead>

        <tbody>
          {area.map(area => (
            <tr key={area.id}
                className={area.id % 2 === 0 ? "bg-blue-50" : "bg-white"}
            >
              <td className="border px-3 py-2 text-center">{area.name}</td>
              <td className="flex gap-2 justify-center border px-3 py-2 space-x-2">
                <button
                  onClick={() => handleEdit(area)}
                  className="bg-green-600 text-white px-2 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(area.id)}
                  className="bg-red-600 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {!area.length && (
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
