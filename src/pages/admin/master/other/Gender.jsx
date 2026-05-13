import { useState } from "react";
import { useGender } from "../../../../context/GenderContext";

export default function Category() {
  const { gender, setGender } = useGender();
  const [value, setValue] = useState("");
  const [editId, setEditId] = useState(null);

  const handleSave = () => {
    const trimmed = value.trim();
    if (!trimmed) return;

    // ✅ Prevent duplicates
    const duplicate = gender.some(
      g => g.name.toLowerCase() === trimmed.toLowerCase() && g.id !== editId
    );
    if (duplicate) {
      alert("This gender already exists!");
      return;
    }

    if (editId) {
      setGender(prev =>
        prev.map(c => (c.id === editId ? { ...c, name: trimmed } : c))
      );
      setEditId(null);
    } else {
      setGender(prev => [...prev, { id: Date.now(), name: trimmed }]);
    }

    setValue("");
  };

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">Gender</h3>

      <div className="flex gap-2 mb-4">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter gender"
          className="border px-3 py-2 rounded w-full"
        />
        <button
          type="button"
          onClick={handleSave}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {editId ? "Update" : "Add"}
        </button>
      </div>

      <table className="w-full border text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="w-2/3 border px-3 py-2">Gender</th>
            <th className="w-1/3 border px-3 py-2 w-32">Action</th>
          </tr>
        </thead>
        <tbody>
          {gender.map(c => (
            <tr key={c.id}>
              <td className="text-center border px-3 py-2">{c.name}</td>
              <td className="border px-3 py-2 flex gap-2 justify-center">
                <button
                  onClick={() => { setValue(c.name); setEditId(c.id); }}
                  className="bg-green-600 text-white px-2 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() =>
                    setGender(prev => prev.filter(x => x.id !== c.id))
                  }
                  className="bg-red-600 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {!gender.length && (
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
