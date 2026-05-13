import { useState } from "react";
import { usePincode } from "../../../../context/PincodeContext"

export default function PinCode() {
  const { pincode, setPincode } = usePincode();
  const [value, setValue] = useState("");
  const [editId, setEditId] = useState(null);

  const handleSave = () => {
    const trimmed = value.trim();
    if (!trimmed) return;

    // ✅ Prevent duplicates safely
    const duplicate = pincode.some(
      pc => (pc.number || "").toLowerCase() === trimmed.toLowerCase() && pc.id !== editId
    );

    if (duplicate) {
      alert("This pin code already exists!");
      return;
    }

    if (editId) {
      setPincode(prev =>
        prev.map(pc => (pc.id === editId ? { ...pc, number: trimmed } : pc))
      );
      setEditId(null);
    } else {
      setPincode(prev => [...prev, { id: Date.now(), number: trimmed }]);
    }

    setValue("");
  };

  const handleEdit = (pc) => {
    setValue(pc.number);
    setEditId(pc.id);
  };

  const handleDelete = (id) => {
    setPincode(prev => prev.filter(pc => pc.id !== id));
  };

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">Pin Code</h3>

      <div className="flex gap-2 mb-4">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter pin code"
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

      <table className="w-full border text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-3 py-2 text-left">Pin Code</th>
            <th className="border px-3 py-2 w-32">Action</th>
          </tr>
        </thead>

        <tbody>
          {pincode.map(pc => (
            <tr key={pc.id} className={pc.id % 2 === 0 ? "bg-blue-50" : "bg-white"}>
              <td className="border px-3 py-2">{pc.number}</td>
              <td className="flex gap-2 border px-3 py-2 justify-center">
                <button
                  onClick={() => handleEdit(pc)}
                  className="bg-green-600 text-white px-2 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(pc.id)}
                  className="bg-red-600 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {!pincode.length && (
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
