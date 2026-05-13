import { useState } from "react";
import { useClass } from "../../../context/ClassContext";

export default function ClassConfiguration({ onClose }) {
  const { classes, setClasses } = useClass();

  const emptyForm = { id: null, className: "" };
  const [formData, setFormData] = useState(emptyForm);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isEdit) {
      setClasses(classes.map(c => c.id === formData.id ? formData : c));
    } else {
      setClasses([...classes, { ...formData, id: Date.now() }]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="bg-white p-6 rounded shadow">
      <div className="flex justify-between mb-4">
        <button onClick={onClose} className="bg-red-500 text-white px-3 py-1 rounded">
          ✕ Close
        </button>
        <h2 className="text-xl font-semibold">Class</h2>
        <button onClick={() => { setIsEdit(false); setFormData(emptyForm); setIsModalOpen(true); }}
          className="bg-blue-600 text-white px-4 py-2 rounded">
          + Add Class
        </button>
      </div>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-3 py-2">Class Name</th>
            <th className="border px-3 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {classes.map(c => (
            <tr key={c.id} className="text-center">
              <td className="border px-3 py-2">{c.className}</td>
              <td className="border px-3 py-2 space-x-2">
                <button onClick={() => { setIsEdit(true); setFormData(c); setIsModalOpen(true); }}
                  className="bg-green-600 text-white px-3 py-1 rounded">
                  Edit
                </button>
                <button onClick={() => setClasses(classes.filter(x => x.id !== c.id))}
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
            <h3 className="font-semibold">{isEdit ? "Edit Class" : "Add Class"}</h3>
            <input
              value={formData.className}
              onChange={e => setFormData({ ...formData, className: e.target.value })}
              className="border px-3 py-2 w-full rounded"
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
