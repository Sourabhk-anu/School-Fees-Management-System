import { useState } from "react";
import { useSession } from "../../../../context/SessionContext";

export default function SessionPage() {
  const { sessions, setSessions } = useSession();

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [editId, setEditId] = useState(null);

  const resetForm = () => {
    setFromDate("");
    setToDate("");
    setEditId(null);
  };

  const handleAddOrUpdate = () => {
    if (!fromDate || !toDate) {
      alert("Both dates are required");
      return;
    }

    // ✅ Prevent duplicate sessions
    const duplicate = sessions.some(
      s =>
        s.fromDate === fromDate &&
        s.toDate === toDate &&
        s.id !== editId
    );

    if (duplicate) {
      alert("This session already exists!");
      return;
    }

    if (editId) {
      // EDIT
      setSessions(prev =>
        prev.map(s =>
          s.id === editId ? { ...s, fromDate, toDate } : s
        )
      );
    } else {
      // ADD
      setSessions(prev => [
        ...prev,
        { id: Date.now(), fromDate, toDate }
      ]);
    }

    resetForm();
  };

  const handleEdit = (session) => {
    setFromDate(session.fromDate);
    setToDate(session.toDate);
    setEditId(session.id);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this session?")) return;
    setSessions(prev => prev.filter(s => s.id !== id));
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month, day] = dateStr.split("-");
    return `${day}-${month}-${year}`;
  };

  return (
    <div className="p-6 bg-white min-h-screen">
      <h2 className="text-xl font-semibold mb-4">Session Management</h2>

      {/* FORM */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <input
          type="date"
          value={fromDate}
          onChange={e => setFromDate(e.target.value)}
          className="border px-3 py-2 rounded"
        />

        <input
          type="date"
          value={toDate}
          onChange={e => setToDate(e.target.value)}
          className="border px-3 py-2 rounded"
        />

        <button
          onClick={handleAddOrUpdate}
          className="bg-blue-600 text-white rounded px-4"
        >
          {editId ? "Update Session" : "Add Session"}
        </button>
      </div>

      {/* TABLE */}
      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Session</th>
            <th className="border p-2 w-40">Actions</th>
          </tr>
        </thead>

        <tbody>
          {sessions.length === 0 && (
            <tr>
              <td colSpan="2" className="text-center p-4 text-gray-500">
                No sessions added
              </td>
            </tr>
          )}

          {sessions.map(session => (
            <tr key={session.id} className={session.id % 2 === 0 ? "bg-blue-50" : "bg-white"}>
              <td className="border p-2">
                {formatDate(session.fromDate)} - {formatDate(session.toDate)}
              </td>

              <td className="border p-2 text-center space-x-2">
                <button
                  onClick={() => handleEdit(session)}
                  className="px-2 py-1 bg-green-600 text-white rounded text-sm"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(session.id)}
                  className="px-2 py-1 bg-red-500 text-white rounded text-sm"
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
