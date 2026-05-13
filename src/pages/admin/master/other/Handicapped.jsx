import { useState } from "react";
import { useHandicapped } from "../../../../context/GenderContext";

export default function Handicapped() {
    const { handicapped, setHandicapped } = useHandicapped();
    const [value, setValue] = useState("");
    const [editId, setEditId] = useState(null);

    const handleSave = () => {
        const trimmed = value.trim();
        if (!trimmed) return;

        if (editId) {
            setHandicapped(prev =>
                prev.map(c => (c.id === editId ? { ...c, name: trimmed } : c))
            );
            setEditId(null);
        } else {
            setHandicapped(prev => [...prev, { id: Date.now(), name: trimmed }]);
        }

        setValue("");
    };

    return (
        <div>
            <h3 className="text-lg font-semibold mb-4">Handicapped</h3>

            <div className="flex gap-2 mb-4">
                <input
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder="Enter handicapped"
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
                        <th className="border px-3 py-2">Handicapped</th>
                        <th className="border px-3 py-2 w-32">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {handicapped.map(c => (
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
                                        setHandicapped(prev => prev.filter(x => x.id !== c.id))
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