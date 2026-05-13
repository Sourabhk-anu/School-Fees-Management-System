import { useState } from "react";
import { useBpl } from "../../../../context/GenderContext";

export default function BplCard() {
    const { bpl, setBpl } = useBpl();
    const [value, setValue] = useState("");
    const [editId, setEditId] = useState(null);

    const handleSave = () => {
        const trimmed = value.trim();
        if (!trimmed) return;

        if (editId) {
            setBpl(prev =>
                prev.map(c => (c.id === editId ? { ...c, name: trimmed } : c))
            );
            setEditId(null);
        } else {
            setBpl(prev => [...prev, { id: Date.now(), name: trimmed }]);
        }

        setValue("");
    };

    return (
        <div>
            <h3 className="text-lg font-semibold mb-4">BPL Card No.</h3>

            <div className="flex gap-2 mb-4">
                <input
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder="Enter bpl Card No"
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
                        <th className="border px-3 py-2">bpl</th>
                        <th className="border px-3 py-2 w-32">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {bpl.map(c => (
                        <tr key={c.id}>
                            <td className="border px-3 py-2">{c.name}</td>
                            <td className="border px-3 py-2 flex gap-2">
                                <button
                                    onClick={() => { setValue(c.name); setEditId(c.id); }}
                                    className="bg-green-600 text-white px-2 py-1 rounded"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() =>
                                        setBpl(prev => prev.filter(x => x.id !== c.id))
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