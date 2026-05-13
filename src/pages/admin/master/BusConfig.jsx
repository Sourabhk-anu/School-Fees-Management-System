import { useState } from "react";
import { useBus } from "../../../context/BusContext";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function BusConfig() {
  const { buses, setBuses } = useBus();

  const [form, setForm] = useState({
    route: "",
    stoppages: "",
    fees: {}, // { stoppageName: fee }
  });

  const [editId, setEditId] = useState(null);

  /* ================= SUBMIT ================= */
  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedRoute = form.route.trim();
    const stoppageList = form.stoppages
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (!trimmedRoute || stoppageList.length === 0) return;

    // Prevent duplicate route
    const duplicate = buses.some(
      (b) =>
        b.route.toLowerCase() === trimmedRoute.toLowerCase() &&
        b.id !== editId
    );
    if (duplicate) {
      alert("This route already exists!");
      return;
    }

    const fees = { ...form.fees }; // ensure fees object

    if (editId) {
      // UPDATE
      setBuses(
        buses.map((b) =>
          b.id === editId
            ? { ...b, route: trimmedRoute, stoppages: stoppageList, fees }
            : b
        )
      );
    } else {
      // ADD
      setBuses([
        ...buses,
        { id: Date.now(), route: trimmedRoute, stoppages: stoppageList, fees },
      ]);
    }

    setForm({ route: "", stoppages: "", fees: {} });
    setEditId(null);
  };

  /* ================= EDIT ================= */
  const handleEdit = (bus) => {
    setEditId(bus.id);
    setForm({
      route: bus.route,
      stoppages: bus.stoppages.join(", "),
      fees: bus.fees || {},
    });
  };

  /* ================= DELETE ================= */
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this route?")) {
      setBuses(buses.filter((b) => b.id !== id));
    }
  };

  /* ================= HANDLE FEE CHANGE ================= */
  const handleFeeChange = (stoppage, value) => {
    setForm((prev) => ({
      ...prev,
      fees: { ...prev.fees, [stoppage]: value },
    }));
  };

  return (
    <div className="w-full bg-white rounded-lg shadow-md p-6 space-y-6 min-h-screen">
      <h2 className="text-xl font-semibold text-gray-700 border-b pb-3">
        Bus Configuration
      </h2>

      {/* ================= FORM ================= */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start"
      >
        {/* Route */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Route
          </label>
          <input
            value={form.route}
            onChange={(e) =>
              setForm({ ...form, route: e.target.value })
            }
            placeholder="Ranchi → Doranda"
            className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
        </div>

        {/* Stoppages */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Stoppages
          </label>
          <input
            value={form.stoppages}
            onChange={(e) =>
              setForm({ ...form, stoppages: e.target.value })
            }
            placeholder="Main Chowk, Lalpur, Kantatoli"
            className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
        </div>

        <button
          type="submit"
          className="w-2/4 mt-6 h-10 bg-blue-600 text-white px-6 rounded hover:bg-blue-700 transition"
        >
          {editId ? "Update Route" : "Add Route"}
        </button>
      </form>

      {/* ================= FEES INPUT ================= */}
      {form.stoppages &&
        form.stoppages
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
          .map((stoppage) => (
            <div key={stoppage} className="flex items-center gap-4 mb-2">
              <span className="w-40">{stoppage}</span>
              <input
                type="number"
                min="0"
                placeholder="Fee"
                value={form.fees[stoppage] || ""}
                onChange={(e) => handleFeeChange(stoppage, e.target.value)}
                className="border px-3 py-1 rounded w-24"
                required
              />
            </div>
          ))}

      {/* ================= TABLE ================= */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="border px-4 py-2 text-left">Route</th>
              <th className="border px-4 py-2 text-left">Stoppages & Fees</th>
              <th className="border px-4 py-2 text-center w-32">Actions</th>
            </tr>
          </thead>

          <tbody>
            {buses.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center py-6 text-gray-400">
                  No routes added yet
                </td>
              </tr>
            ) : (
              buses.map((b) => (
                <tr key={b.id} className="hover:bg-gray-50">
                  <td className="border px-4 py-2">{b.route}</td>
                  <td className="border px-4 py-2">
                    {b.stoppages.map((s) => (
                      <div key={s} className="flex justify-between">
                        <span>{s}</span>
                        <span>₹ {b.fees?.[s] || 0}</span>
                      </div>
                    ))}
                  </td>
                  <td className="border px-4 py-2">
                    <div className="flex justify-center gap-3">
                      <button
                        onClick={() => handleEdit(b)}
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded"
                        title="Edit"
                      >
                        <FaEdit size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(b.id)}
                        className="p-2 text-red-600 hover:bg-red-100 rounded"
                        title="Delete"
                      >
                        <FaTrash size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
