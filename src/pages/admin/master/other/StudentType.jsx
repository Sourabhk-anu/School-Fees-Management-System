import { useState } from "react";
import { useStudentType } from "../../../../context/StudentTypeContext";

export default function StudentType() {
  const { studentType, setStudentType } = useStudentType();
  const [value, setValue] = useState("");
  const [editId, setEditId] = useState(null);

  const handleSave = () => {
    const trimmed = value.trim();
    if (!trimmed) return;

    // ✅ Prevent duplicates safely
    const duplicate = studentType.some(
      st => (st.name || "").toLowerCase() === trimmed.toLowerCase() && st.id !== editId
    );

    if (duplicate) {
      alert("This student type already exists!");
      return;
    }

    if (editId) {
      setStudentType(prev =>
        prev.map(st => (st.id === editId ? { ...st, name: trimmed } : st))
      );
      setEditId(null);
    } else {
      setStudentType(prev => [...prev, { id: Date.now(), name: trimmed }]);
    }

    setValue("");
  };

  const handleEdit = (st) => {
    setValue(st.name);
    setEditId(st.id);
  };

  const handleDelete = (id) => {
    setStudentType(prev => prev.filter(st => st.id !== id));
  };

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">Student Type</h3>

      {/* INPUT + BUTTON */}
      <div className="flex gap-2 mb-4">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter student type"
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
            <th className="border px-3 py-2 text-left">Student Type</th>
            <th className="border px-3 py-2 w-32">Action</th>
          </tr>
        </thead>

        <tbody>
          {studentType.map(st => (
            <tr key={st.id} className={st.id % 2 === 0 ? "bg-blue-50" : "bg-white"}>
              <td className="border px-3 py-2">{st.name}</td>
              <td className="flex gap-2 border px-3 py-2 justify-center">
                <button
                  onClick={() => handleEdit(st)}
                  className="bg-green-600 text-white px-2 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(st.id)}
                  className="bg-red-600 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {!studentType.length && (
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
