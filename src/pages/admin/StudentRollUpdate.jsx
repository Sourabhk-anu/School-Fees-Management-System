import { useState } from "react";
import { FaSearch, FaSave } from "react-icons/fa";
import { useStudents } from "../../context/StudentContext";
import { useClass } from "../../context/ClassContext";
import { useSection } from "../../context/SectionContext";
import { useSession } from "../../context/SessionContext";

export default function StudentRollUpdate({ onClose }) {
    const { students, setStudents } = useStudents();
    const { classes } = useClass();
    const { sections } = useSection();
    const { sessions } = useSession();


    const [session, setSession] = useState("");
    const [className, setClassName] = useState("");
    const [section, setSection] = useState("");
    const [filtered, setFiltered] = useState([]);

    const handleSearch = () => {
        console.log("Students:", students);
        console.log("Searching:", { session, className, section });

        const result = students.filter((s) => {
            return (
                (!session || s.session === session) &&   // session is string
                (!className || s.class === className) && // class key fixed
                (!section || s.section === section)     // section key matches
            );
        });

        console.log("Filtered Result:", result);
        setFiltered(result);
    };


    const handleRollChange = (id, value) => {
        setFiltered((prev) =>
            prev.map((s) => (s.id === id ? { ...s, roll: value } : s))
        );
    };

    const handleSave = () => {
        setStudents((prev) =>
            prev.map((s) => {
                const updated = filtered.find((f) => f.id === s.id);
                return updated ? { ...s, roll: updated.roll } : s;
            })
        );
        alert("✅ Roll Numbers Updated");
    };

    return (
        <div className="w-full bg-white p-4 rounded shadow">
            {/* HEADER */}
            <div className="flex justify-between mb-4">
                <h2 className="text-lg font-semibold">Roll Number Update</h2>
                <button
                    onClick={onClose}
                    className="px-3 py-1 bg-gray-400 text-white rounded"
                >
                    Close
                </button>
            </div>

            {/* FILTER */}
            <div className="flex gap-3 mb-4">
                {/* SESSION */}
                <select
                    value={session}
                    onChange={(e) => setSession(e.target.value)}
                    className="border p-2 rounded w-full"
                >
                    <option value="">Select Session</option>
                    {sessions.map((s) => {
                        const label = `${s.fromDate} to ${s.toDate}`;
                        return (
                            <option key={s.id} value={label}>
                                {label}
                            </option>
                        );
                    })}
                </select>

                {/* CLASS */}
                <select
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                    className="border p-2 rounded w-full"
                >
                    <option value="">Select Class</option>
                    {classes.map((s) => (
                        <option key={s.id} value={s.className}>
                            {s.className}
                        </option>
                    ))}
                </select>

                {/* SECTION */}
                <select
                    value={section}
                    onChange={(e) => setSection(e.target.value)}
                    className="border p-2 rounded w-full"
                >
                    <option value="">Select Section</option>
                    {sections.map((sec) => (
                        <option key={sec.id} value={sec.sectionName}>
                            {sec.sectionName}
                        </option>
                    ))}
                </select>
                <button
                    onClick={handleSearch}
                    className="px-8 py-2 bg-blue-600 font-bold text-white rounded flex items-center gap-2"
                >
                    Get
                </button>
            </div>

            {/* TABLE */}
            <div className="overflow-x-auto border rounded">
                <table className="w-full text-sm border-collapse">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="border px-2 py-1">Student ID</th>
                            <th className="border px-2 py-1">Student Name</th>
                            <th className="border px-2 py-1">Class</th>
                            <th className="border px-2 py-1">Section</th>
                            <th className="border px-2 py-1">Roll No</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((s) => (
                            <tr key={s.id}>
                                <td className="border px-2 py-1">{s.studentId}</td>
                                <td className="border px-2 py-1">{s.name}</td>
                                <td className="border px-2 py-1">{s.class}</td>
                                <td className="border px-2 py-1">{s.section}</td>
                                <td className="border px-2 py-1">
                                    <input
                                        value={s.roll}
                                        onChange={(e) =>
                                            handleRollChange(s.id, e.target.value)
                                        }
                                        className="border px-2 py-1 w-20"
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* SAVE */}
            {filtered.length > 0 && (
                <div className="flex justify-end mt-4">
                    <button
                        onClick={handleSave}
                        className="px-6 py-2 bg-green-600 text-white rounded flex items-center gap-2"
                    >
                        <FaSave /> Save Changes
                    </button>
                </div>
            )}
        </div>
    );
}
