import { FaTrash, FaUndo } from "react-icons/fa";
import { useStudents } from "../../context/StudentContext";

export default function DeletedStudents() {
  const { deletedStudents, setDeletedStudents, setStudents } = useStudents();

  const handlePermanentDelete = (id) => {
    if (!window.confirm("Permanently delete this record?")) return;

    // ✅ Safe functional update
    setDeletedStudents((prev) =>
      prev.filter((student) => student.id !== id)
    );
  };

  const handleRestore = (student) => {
    if (!window.confirm("Restore this student record?")) return;

    setStudents(prev => [...prev, student]);

    setDeletedStudents(prev =>
      prev.filter(s => s.id !== student.id)
    );
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-xl font-bold mb-4">
        Deleted Students Backup
      </h2>

      {deletedStudents.length === 0 ? (
        <p className="text-gray-400">
          No deleted student records available
        </p>
      ) : (
        <div className="overflow-x-auto border rounded-lg">
          <table className="min-w-full text-sm border-collapse">
            <thead className="bg-gray-100">
              <tr>
                {[
                  "Actions", "Image", "Session", "Date", "Student ID", "Student Type",
                  "Student Name", "Gender", "DOB", "Class", "Section", "Roll", "Mark of Identity",
                  "Handicapped", "Handicapped Type", "BPL Card No", "Religion", "Caste",
                  "Aadhar No", "Bank Name", "Account No", "IFSC Code", "Branch",
                  "Hostel Facility", "Father Name", "Father Qualification", "Mother Name", "Mother Qualification",
                  "Father Occupation", "Mother Occupation", "Guardian", "Relation", "Mobile",
                  "Email", "Present Address", "Permanent Address", "Route", "Stoppage", "Documents"
                ].map((h) => (
                  <th
                    key={h}
                    className="border px-3 py-2 text-xs font-semibold"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {deletedStudents.map((s, i) => (
                <tr key={s.id} className="hover:bg-red-50">
                  <td className="border px-2 py-1">
                    <div className="flex justify-center">
                      <button
                        onClick={() => handleRestore(s)}
                        className="p-2 bg-green-50 text-green-600 rounded
                                  hover:bg-green-100 transition"
                        title="Restore Student"
                      >
                        <FaUndo size={14} />
                      </button>

                      {/* PERMANENT DELETE */}
                      <button
                        onClick={() => handlePermanentDelete(s.id)}
                        className="p-2 bg-red-50 text-red-600 rounded
                                  hover:bg-red-100 transition"
                        title="Permanent Delete"
                      >
                        <FaTrash size={14} />
                      </button>
                    </div>
                  </td>
                  <td className="border px-2 py-1">
                    {s.image ? (
                      <img
                        src={s.image}
                        alt={s.studentName}
                        className="w-12 h-12 object-cover rounded"
                      />
                    ) : (
                      <span className="text-gray-400 text-xs">No Image</span>
                    )}
                  </td>
                  <td className="border px-2 py-1">{s.session}</td>
                  <td className="border px-2 py-1">{s.date}</td>
                  <td className="border px-2 py-1">{s.studentId}</td>
                  <td className="border px-2 py-1">{s.studentType}</td>
                  <td className="border px-2 py-1">{s.name}</td>
                  <td className="border px-2 py-1">{s.gender}</td>
                  <td className="border px-2 py-1">{s.dob}</td>
                  <td className="border px-2 py-1">{s.class}</td>
                  <td className="border px-2 py-1">{s.section}</td>
                  <td className="border px-2 py-1">{s.roll}</td>
                  <td className="border px-2 py-1">{s.markOfIdentity}</td>
                  <td className="border px-2 py-1">{s.handicapped}</td>
                  <td className="border px-2 py-1">{s.handicappedType}</td>
                  <td className="border px-2 py-1">{s.bpl}</td>
                  <td className="border px-2 py-1">{s.religion}</td>
                  <td className="border px-2 py-1">{s.caste}</td>
                  <td className="border px-2 py-1">{s.aadhar}</td>
                  <td className="border px-2 py-1">{s.bank}</td>
                  <td className="border px-2 py-1">{s.account}</td>
                  <td className="border px-2 py-1">{s.ifsc}</td>
                  <td className="border px-2 py-1">{s.branch}</td>
                  <td className="border px-2 py-1">{s.hostel}</td>
                  <td className="border px-2 py-1">{s.fatherName}</td>
                  <td className="border px-2 py-1">{s.fatherQualification}</td>
                  <td className="border px-2 py-1">{s.motherName}</td>
                  <td className="border px-2 py-1">{s.motherQualification}</td>
                  <td className="border px-2 py-1">{s.fatherOccupation}</td>
                  <td className="border px-2 py-1">{s.motherOccupation}</td>
                  <td className="border px-2 py-1">{s.guardian}</td>
                  <td className="border px-2 py-1">{s.relation}</td>
                  <td className="border px-2 py-1">{s.mobile}</td>
                  <td className="border px-2 py-1">{s.email}</td>
                  <td className="border px-2 py-1">{s.presentAddress}</td>
                  <td className="border px-2 py-1">{s.permanentAddress}</td>
                  <td className="border px-2 py-1">{s.route}</td>
                  <td className="border px-2 py-1">{s.stoppage}</td>
                  <td className="border px-2 py-1">
                    {s.documents &&
                      Object.entries(s.documents).map(([key, file]) => (
                        <div key={key}>
                          <a
                            href={file.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 underline"
                          >
                            {file.name}
                          </a>
                        </div>
                      ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
