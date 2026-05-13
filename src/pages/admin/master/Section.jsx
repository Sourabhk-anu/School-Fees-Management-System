import { useState } from "react";
import { useClass } from "../../../context/ClassContext";

export default function SectionConfiguration({ onClose }) {
  const { classes } = useClass();

  const [sections, setSections] = useState([]);
  const emptyForm = { id: null, className: "", sectionName: "" };
  const [formData, setFormData] = useState(emptyForm);
  const [isEdit, setIsEdit] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isEdit) {
      setSections(sections.map(s => s.id === formData.id ? formData : s));
    } else {
      setSections([...sections, { ...formData, id: Date.now() }]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="bg-white p-6 rounded shadow">
      <div className="flex justify-between mb-4">
        <button onClick={onClose} className="bg-red-500 text-white px-3 py-1 rounded">
          ✕ Close
        </button>
        <h2 className="text-xl font-semibold">Section</h2>
        <button onClick={() => { setIsEdit(false); setFormData(emptyForm); setIsModalOpen(true); }}
          className="bg-blue-600 text-white px-4 py-2 rounded">
          + Add Section
        </button>
      </div>

      <table className="w-full border text-center">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-3 py-2">Class</th>
            <th className="border px-3 py-2">Section</th>
            <th className="border px-3 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {sections.map(s => (
            <tr key={s.id}>
              <td className="border px-3 py-2">{s.className}</td>
              <td className="border px-3 py-2">{s.sectionName}</td>
              <td className="border px-3 py-2 flex justify-center gap-2">
                <button onClick={() => { setIsEdit(true); setFormData(s); setIsModalOpen(true); }}
                  className="bg-green-600 text-white px-3 py-1 rounded">
                  Edit
                </button>
                <button onClick={() => setSections(sections.filter(x => x.id !== s.id))}
                  className="bg-red-600 text-white px-3 py-1 rounded">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded w-96 space-y-3">
            <h3 className="font-semibold">{isEdit ? "Edit Section" : "Add Section"}</h3>

            <select
              value={formData.className}
              onChange={e => setFormData({ ...formData, className: e.target.value })}
              className="border px-3 py-2 w-full rounded"
              required
            >
              <option value="">Select Class</option>
              {classes.map(c => (
                <option key={c.id} value={c.className}>{c.className}</option>
              ))}
            </select>

            <input
              value={formData.sectionName}
              onChange={e => setFormData({ ...formData, sectionName: e.target.value })}
              className="border px-3 py-2 w-full rounded"
              placeholder="Section (A/B/C)"
              required
            />

            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setIsModalOpen(false)} className="border px-4 py-2 rounded">
                Cancel
              </button>
              <button className="bg-blue-600 text-white px-4 py-2 rounded">
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
