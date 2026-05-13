import { FaEdit, FaTrash, FaSearch, FaTimes, FaEye, FaFilePdf, FaFileExcel } from "react-icons/fa";
import { useState } from "react";
import { useNavigate } from "react-router-dom"
import { useStudents } from "../../context/StudentContext";
import StudentDetailsForm from "./StudentForm";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import "jspdf-autotable";
import * as XLSX from "xlsx";

export default function StudentsDetails({ onClose }) {

  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editStudent, setEditStudent] = useState(null);
  const [viewStudent, setViewStudent] = useState(null);

  const {
    students,
    setStudents,
    setDeletedStudents,
  } = useStudents();

  /* 🔍 SEARCH FILTER */
  const filteredStudents = students.filter((s, index) => {
    const term = search.toLowerCase();
    return (
      (index + 1).toString().includes(term) ||
      s.studentId?.toLowerCase().includes(term) ||
      s.studentName?.toLowerCase().includes(term) ||
      s.class?.toLowerCase().includes(term) ||
      s.section?.toLowerCase().includes(term) ||
      s.session?.toLowerCase().includes(term)
    );
  });

  /* ✏️ EDIT */
  const handleEdit = (student) => {
    navigate("/students/add", {
      state: student,
    });
  };

  /* 🗑️ DELETE */
  const handleDelete = (student) => {
    if (!window.confirm("Delete this student?")) return;

    setStudents((prev) => prev.filter((s) => s.id !== student.id));
    setDeletedStudents((prev) => [...prev, student]);
  };

  const downloadExcel = (student) => {
    const worksheet = XLSX.utils.json_to_sheet([student]);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Student");
    XLSX.writeFile(workbook, `Student_${student.studentId}.xlsx`);
  };

  const downloadPDF = (student) => {
    const doc = new jsPDF();

    doc.setFontSize(14);
    doc.text("Student Details", 14, 15);

    const rows = Object.entries(student).map(([key, value]) => [
      key.replace(/([A-Z])/g, " $1"),
      typeof value === "object"
        ? JSON.stringify(value, null, 2)
        : String(value)
    ]);

    autoTable(doc, {
      head: [["Field", "Value"]],
      body: rows,
      startY: 25,
      styles: {
        fontSize: 8,
        cellPadding: 2,
      },
      headStyles: {
        fillColor: [22, 101, 216], // blue
      },
    });

    doc.save(`Student_${student.studentId}.pdf`);
  };

  return (
    <>
      {/* ===================== MAIN PAGE ===================== */}
      <div className="w-full bg-white p-4 rounded shadow">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Student Details</h2>

          <div className="flex gap-2">
            <button
              onClick={() => {
                setEditStudent(null);
                setShowForm(true);
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              + Add Student
            </button>

            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-400 text-white rounded"
            >
              Close
            </button>
          </div>
        </div>

        {/* SEARCH */}
        <div className="mb-4 flex items-center gap-2">
          <div className="relative w-80">
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search by S.No, ID, Name, Class, Section, Session"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm
                         border rounded-md
                         focus:outline-none focus:ring-2 focus:ring-blue-500
                         shadow-sm"
            />
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto rounded-lg border shadow-sm">
          <table className="min-w-[2400px] text-sm text-gray-700 border-collapse">
            <thead className="bg-gray-100 text-gray-800 sticky top-0 z-10">
              <tr>
                {[
                  "Actions", "Image", "Session", "Date", "Student ID", "Student Type",
                  "Student Name", "Gender", "DOB", "Class", "Section", "Roll",
                  "Mark of Identity", "Handicapped", "Handicapped Type",
                  "BPL Card No", "Religion", "Category", "Caste", "Aadhar No", "Area", "State", "District", "Pincode",
                  "Bank Name", "Account No", "IFSC Code", "Branch",
                  "Hostel Facility", "Father Name", "Father Qualification",
                  "Mother Name", "Mother Qualification", "Father Occupation",
                  "Mother Occupation", "Guardian", "Relation", "Mobile",
                  "Email", "Present Address", "Permanent Address",
                  "Route", "Stoppage", "Documents"
                ].map(h => (
                  <th
                    key={h}
                    className="border px-3 py-2 font-semibold text-xs uppercase whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan={40} className="text-center py-4 text-gray-500">
                    No records found
                  </td>
                </tr>
              )}

              {filteredStudents.map((s, i) => (
                <tr
                  key={s.id}
                  className={`${i % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-blue-50`}
                >
                  <td className="flex justify-center gap-1 px-2 py-1">
                    <button
                      onClick={() => handleEdit(s)}
                      className="p-2 rounded bg-green-50 text-green-600 hover:bg-green-100"
                    >
                      <FaEdit />
                    </button>

                    {/* DELETE */}
                    <button
                      onClick={() => handleDelete(s)}
                      className="p-2 rounded bg-red-50 text-red-600 hover:bg-red-100"
                      title="Delete"
                    >
                      <FaTrash />
                    </button>

                    <button
                      onClick={() => setViewStudent(s)}
                      className="p-2 rounded bg-blue-50 text-blue-600 hover:bg-blue-100"
                      title="View"
                    >
                      <FaEye />
                    </button>
                  </td>

                  {/* <td className="border px-2 py-1">{s.image}</td> */}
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
                  <td className="border px-2 py-1">
                    {typeof s.session === "string"
                      ? s.session
                      : s.session?.fromDate && s.session?.toDate
                        ? `${s.session.fromDate} to ${s.session.toDate}`
                        : ""}
                  </td>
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
                  <td className="border px-2 py-1">{s.category}</td>
                  <td className="border px-2 py-1">{s.caste}</td>
                  <td className="border px-2 py-1">{s.aadhar}</td>
                  <td className="border px-2 py-1">{s.area}</td>
                  <td className="border px-2 py-1">{s.state}</td>
                  <td className="border px-2 py-1">{s.district}</td>
                  <td className="border px-2 py-1">{s.pincode}</td>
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
                  <td className="border px-2 py-1">
                    {s.presentAddress}
                  </td>
                  <td className="border px-2 py-1">
                    {s.permanentAddress}
                  </td>
                  <td className="border px-2 py-1">{s.route}</td>
                  <td className="border px-2 py-1">{s.stoppage}</td>

                  <td className="border px-2 py-1">
                    {s.documents &&
                      Object.entries(s.documents).map(([k, f]) => (
                        <div key={k}>
                          <a
                            href={f.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 underline"
                          >
                            {f.name}
                          </a>
                        </div>
                      ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {viewStudent && (
          <div className="mt-6 p-4 border rounded bg-gray-50">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-semibold">
                Student Details – {viewStudent.studentId}
              </h3>

              <button
                onClick={() => setViewStudent(null)}
                className="text-sm text-red-600 hover:underline"
              >
                Close View
              </button>
            </div>

            {/* DOWNLOAD BUTTONS */}
            <div className="flex gap-3 mb-4">
              <button
                onClick={() => downloadPDF(viewStudent)}
                className="flex items-center gap-2 px-3 py-2 bg-red-600 text-white rounded"
              >
                <FaFilePdf /> Download PDF
              </button>

              <button
                onClick={() => downloadExcel(viewStudent)}
                className="flex items-center gap-2 px-3 py-2 bg-green-600 text-white rounded"
              >
                <FaFileExcel /> Download Excel
              </button>
            </div>

            {/* DETAILS GRID */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
              {Object.entries(viewStudent).map(([key, value]) => (
                <div key={key} className="border p-2 rounded bg-white">
                  <span className="font-semibold capitalize">
                    {key.replace(/([A-Z])/g, " $1")}:
                  </span>
                  <div className="text-gray-700 break-all">
                    {typeof value === "object" ? JSON.stringify(value) : value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        </div>
      </div>

      {/* ===================== MODAL ===================== */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white w-[95%] max-w-6xl rounded-lg shadow-lg relative">

            <button
              onClick={() => setShowForm(false)}
              className="absolute top-3 right-3 text-gray-600 hover:text-black"
            >
              <FaTimes />
            </button>

          </div>
        </div>
      )}
    </>
  );
}
