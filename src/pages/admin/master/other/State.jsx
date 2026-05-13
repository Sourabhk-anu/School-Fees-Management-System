import { useState } from "react";
import { useStateData } from "../../../../context/StateContext";

export default function State() {
  const { states, setStates } = useStateData();
  const [value, setValue] = useState("");
  const [editId, setEditId] = useState(null);

  const handleSave = () => {
    const trimmed = value.trim();
    if (!trimmed) return;

    if (editId) {
      setStates(prev =>
        prev.map(s => (s.id === editId ? { ...s, name: trimmed } : s))
      );
      setEditId(null);
    } else {
      setStates(prev => [...prev, { id: Date.now(), name: trimmed }]);
    }
    setValue("");
  };

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">State</h3>

      <div className="flex gap-2 mb-4">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter state"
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
            <th className="border px-3 py-2 text-left">State</th>
            <th className="border px-3 py-2 w-32">Action</th>
          </tr>
        </thead>
        <tbody>
          {states.map(s => (
            <tr key={s.id}>
              <td className="border px-3 py-2">{s.name}</td>
              <td className="border px-3 py-2 flex gap-2">
                <button
                  onClick={() => { setValue(s.name); setEditId(s.id); }}
                  className="bg-green-600 text-white px-2 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() =>
                    setStates(prev => prev.filter(st => st.id !== s.id))
                  }
                  className="bg-red-600 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
