import { useState } from "react";
import { useBloodGroup } from "../../../../context/BloodGroupContext";

export default function BloodGroup() {
  // ✅ FIX 1: correct hook usage
  const { bloodGroup, setBloodGroup } = useBloodGroup();

  const [value, setValue] = useState("");
  const [editId, setEditId] = useState(null);

  const handleSave = () => {
    const trimmed = value.trim();
    if (!trimmed) return;

    const duplicate = bloodGroup.some(bg => bg.name.toLowerCase() === trimmed.toLowerCase());
    if (!editId && duplicate) {
      alert("This blood group already exists!");
      return;
    }

    if (editId) {
      setBloodGroup(prev =>
        prev.map(bg =>
          bg.id === editId ? { ...bg, name: trimmed } : bg
        )
      );
      setEditId(null);
    } else {
      setBloodGroup(prev => [
        ...prev,
        { id: Date.now(), name: trimmed }
      ]);
    }

    setValue("");
  };

  const handleEdit = (bg) => {
    setValue(bg.name);
    setEditId(bg.id);
  };

  const handleDelete = (id) => {
    setBloodGroup(prev => prev.filter(bg => bg.id !== id));
  };

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">Blood Group</h3>

      {/* INPUT + BUTTON */}
      <div className="flex gap-2 mb-4">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter blood group"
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
            <th className="border px-3 py-2 text-left">Name</th>
            <th className="border px-3 py-2 w-32 text-center">Action</th>
          </tr>
        </thead>

        <tbody>
          {bloodGroup.map(bg => (
            <tr
              key={bg.id}
              className={bg.id % 2 === 0 ? "bg-blue-50" : "bg-white"}
            >
              <td className="border px-3 py-2">{bg.name}</td>
              <td className="border px-3 py-2">
                <div className="flex gap-2 justify-center">
                  <button
                    onClick={() => handleEdit(bg)}
                    className="bg-green-600 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(bg.id)}
                    className="bg-red-600 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}

          {!bloodGroup.length && (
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
