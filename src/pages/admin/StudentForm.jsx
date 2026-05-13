import React, { useState, useEffect, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useBus } from "../../context/BusContext";
import { useClass } from "../../context/ClassContext";
import { useSection } from "../../context/SectionContext";
import { useCategory } from "../../context/CategoryContext";
import { useGender } from "../../context/GenderContext"
import { useReligion } from "../../context/ReligionContext"
import { useStateData } from "../../context/StateContext"
import { useSession } from "../../context/SessionContext"
import { useStudentType } from "../../context/StudentTypeContext"
import { useBloodGroup } from "../../context/BloodGroupContext"
import { useCaste } from "../../context/CasteContext"
import { useStudents } from "../../context/StudentContext"
import { usePincode } from "../../context/PincodeContext"
import { useHandicapped } from "../../context/HandicappedContext"
import { useDistrict } from "../../context/DistrictContext";
import { useBpl } from "../../context/BPLContext"
import { useArea } from "../../context/AreaContext"

const LabelInput = React.memo(
  ({ label, type = "text", value, onChange, error, disabled, required }) => (
    <div className="w-full">
      <div className="flex gap-1">
        <label className="w-2/5 text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        <input
          type={type}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={`w-2/4 px-3 py-2 border rounded
            ${error ? "border-red-500" : "border-gray-300 focus:ring-2 focus:ring-blue-500"}
            ${disabled ? "bg-gray-100 cursor-not-allowed" : "bg-white"}
          `}
        />
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  )
);

const LabelSelect = React.memo(
  ({ label, value, onChange, options = [], error, optionLabel, optionValue, required }) => (
    <div className="w-full">
      <div className="flex gap-1">
        <label className="w-2/5 text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>

        <select
          value={value}
          onChange={onChange}
          className={`w-2/4 px-3 py-2 border rounded
            ${error ? "border-red-500" : "border-gray-300 focus:ring-2 focus:ring-blue-500"}
          `}
        >
          <option value="">Select {label}</option>
          {options.map((o) => (
            <option key={o.id || o} value={o[optionValue] ?? o}>
              {o[optionLabel] ?? o}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  )
);

/* ================= MAIN COMPONENT ================= */

export default function StudentDetailsForm({ onClose }) {

  const navigate = useNavigate();
  const location = useLocation();

  const { buses } = useBus();
  const { classes } = useClass();
  const { sections } = useSection();
  const { categories } = useCategory();
  const { gender } = useGender();
  const { religion } = useReligion();
  const { states } = useStateData();
  const { sessions } = useSession();
  const { studentType } = useStudentType();
  const { bloodGroup } = useBloodGroup();
  const { caste } = useCaste();
  const { pincode } = usePincode();
  const { handicapped } = useHandicapped();
  const { districts } = useDistrict();
  const { bpl } = useBpl();
  const { area } = useArea();

  const [activeTab, setActiveTab] = useState("school");
  const [errors, setErrors] = useState({});
  const [transportEnabled, setTransportEnabled] = useState(false);
  const [sameAsPresent, setSameAsPresent] = useState(false);
  const [studentImage, setStudentImage] = useState(null);
  const { students, setStudents } = useStudents();
  const [selectedStateId, setSelectedStateId] = useState("");
  const [selectedDistrictId, setSelectedDistrictId] = useState("");

  console.log("Districts in student form:", districts);
  const editingStudent = location.state || null;


  const initialSchool = {
    session: "",
    studentType: "",
    admissionDate: "",
    studentName: "",
    studentId: "",
    class: "",
    section: "",
    rollNo: "",
  };

  const initialStudent = {
    contact: "",
    dob: "",
    gender: "",
    category: "",
    area: "",
    district: "",
    state: "",
    pincode: "",
    bloodGroup: "",
    markOfIdentity: "",
    handicapped: "",
    handicappedType: "",
    bplStatus: "",
    bplNumber: "",
    religion: "",
    category: "",
    caste: "",
    aadharNo: "",
    nameOfTheBank: "",
    bankAccountNo: "",
    IFSCCode: "",
    branchName: "",
    hostelFacility: "",
  };

  const guardianDetails = {
    father: "",
    fatherOccupation: "",
    mother: "",
    motherOccupation: "",
    fatherQualification: "",
    motherQualification: "",
    guardian: "",
    relationWithGuardian: "",
    presentAddress: "",
    permanentAddress: "",
    mobile: "",
    email: "",
  }

  const initialTransport = {
    route: "",
    stoppage: "",
  };

  const [schoolForm, setSchoolForm] = useState(initialSchool);
  const [studentForm, setStudentForm] = useState(initialStudent);
  const [guardianForm, setGuardianForm] = useState(guardianDetails);
  const [transportForm, setTransportForm] = useState(initialTransport);
  const [documents, setDocuments] = useState({
    photo: null,
    transferCertificate: null,
    marksheet: null,
    migrationCertificate: null,
    characterCertificate: null,
    casteCertificate: null,
  });

  const selectedBus = buses.find(b => b.route === transportForm.route);

  const stateOptions = states.filter((state) =>
    districts.some((d) => d.stateId === state.id)
  );

  const districtOptions = districts.filter(
  (d) => d.stateId === selectedStateId
);

useEffect(() => {
  if (editingStudent) return;

  const PREFIX = 202610;

  const validIds = (students || [])
    .map(s => Number(s.studentId))
    .filter(id => !isNaN(id) && id >= PREFIX);

  if (validIds.length === 0) {
    setSchoolForm(prev => ({
      ...prev,
      studentId: `${PREFIX}01`,
    }));
    return;
  }

  const nextId = Math.max(...validIds) + 1;

  setSchoolForm(prev => ({
    ...prev,
    studentId: String(nextId),
  }));

}, [students, editingStudent]);

  useEffect(() => {
    if (!editingStudent) return;

    /* ===== SCHOOL ===== */
    setSchoolForm({
      session: editingStudent.session || "",
      studentType: editingStudent.studentType || "",
      admissionDate: editingStudent.date || "",
      studentName: editingStudent.name || "",
      studentId: editingStudent.studentId || "",
      class: editingStudent.class || "",
      section: editingStudent.section || "",
      rollNo: editingStudent.roll || "",
    });

    /* ===== STUDENT ===== */
    setStudentForm({
      contact: editingStudent.contact || "",
      dob: editingStudent.dob || "",
      gender: editingStudent.gender || "",
      category: editingStudent.category || "",
      area: editingStudent.area || "",
      district: editingStudent.district || "",
      state: editingStudent.state || "",
      pincode: editingStudent.pincode || "",
      bloodGroup: editingStudent.bloodGroup || "",
      markOfIdentity: editingStudent.markOfIdentity || "",
      handicapped: editingStudent.handicapped || "",
      handicappedType: editingStudent.handicappedType || "",
      bplStatus: editingStudent.bpl || "",
      bplNumber: editingStudent.bplNumber || "",
      religion: editingStudent.religion || "",
      caste: editingStudent.caste || "",
      aadharNo: editingStudent.aadhar || "",
      nameOfTheBank: editingStudent.bank || "",
      bankAccountNo: editingStudent.account || "",
      IFSCCode: editingStudent.ifsc || "",
      branchName: editingStudent.branch || "",
      hostelFacility: editingStudent.hostel || "",
    });

    setStudentImage(editingStudent.image || null);

    /* ===== GUARDIAN ===== */
    setGuardianForm({
      father: editingStudent.fatherName || "",
      fatherOccupation: editingStudent.fatherOccupation || "",
      fatherQualification: editingStudent.fatherQualification || "",
      mother: editingStudent.motherName || "",
      motherOccupation: editingStudent.motherOccupation || "",
      motherQualification: editingStudent.motherQualification || "",
      guardian: editingStudent.guardian || "",
      relationWithGuardian: editingStudent.relation || "",
      presentAddress: editingStudent.presentAddress || "",
      permanentAddress: editingStudent.permanentAddress || "",
      mobile: editingStudent.mobile || "",
      email: editingStudent.email || "",
    });

    /* ===== TRANSPORT ===== */
    setTransportForm({
      route: editingStudent.route || "",
      stoppage: editingStudent.stoppage || "",
    });

    setTransportEnabled(!!editingStudent.route);

  }, [editingStudent]);


  useEffect(() => {
    // Do not auto-calculate roll while editing
    if (editingStudent) return;

    const selectedClass = schoolForm.class;
    const selectedSection = schoolForm.section;

    if (!selectedClass || !selectedSection) return;

    // Filter students by selected class & section
    const sameClassSectionStudents = students.filter(
      (s) => s.class === selectedClass && s.section === selectedSection
    );

    if (sameClassSectionStudents.length === 0) {
      // No previous students → start from 1
      setSchoolForm((prev) => ({
        ...prev,
        rollNo: "1",
      }));
    } else {
      // Find max roll and increment
      const maxRoll = Math.max(
        ...sameClassSectionStudents.map((s) => Number(s.roll || 0))
      );

      setSchoolForm((prev) => ({
        ...prev,
        rollNo: (maxRoll + 1).toString(),
      }));
    }
  }, [schoolForm.class, schoolForm.section, students, editingStudent]);

  const serializeDocuments = (docs) => {
    const result = {};

    Object.keys(docs).forEach((key) => {
      if (docs[key]) {
        result[key] = {
          name: docs[key].name,
          type: docs[key].type,
          url: URL.createObjectURL(docs[key]), // 👈 viewable
        };
      }
    });

    return result;
  };

  const validateForm = () => {
    const newErrors = {};

    // ===== SCHOOL =====
    if (!schoolForm.session) newErrors.session = "Session is required";
    if (!schoolForm.studentType) newErrors.studentType = "Student Type is required";
    if (!schoolForm.studentName) newErrors.studentName = "Student Name is required";
    if (!schoolForm.class) newErrors.class = "Class is required";
    if (!schoolForm.admissionDate) newErrors.admissionDate = "Admission Date is required";
    if (!schoolForm.section) newErrors.section = "Section is required";
    if (!schoolForm.studentId) newErrors.studentId = "Student ID is required";
    if (!schoolForm.rollNo) newErrors.rollNo = "Roll No is required";

    // ===== STUDENT =====
    if (!studentForm.dob) newErrors.dob = "DOB is required";
    if (!studentForm.gender) newErrors.gender = "Gender is required";
    if (!studentForm.area) newErrors.area = "Area is required";
    if (!studentForm.district) newErrors.district = "District is required";
    if (!studentForm.state) newErrors.state = "State is required";
    if (!studentForm.pincode) newErrors.pincode = "Pincode is required";

    if (!studentForm.bplStatus)
      newErrors.bplStatus = "BPL selection is required";

    if (studentForm.bplStatus === "Yes" && !studentForm.bplNumber)
      newErrors.bplNumber = "BPL Number is required";

    if (!studentForm.hostelFacility)
      newErrors.hostelFacility = "Hostel Facility is required";

    // ===== GUARDIAN =====
    if (!guardianForm.father) newErrors.father = "Father's name is required";
    if (!guardianForm.presentAddress)
      newErrors.presentAddress = "Present Address is required";
    if (!guardianForm.permanentAddress)
      newErrors.permanentAddress = "Permanent Address is required";

    // ===== TRANSPORT =====
    if (transportEnabled && !transportForm.route)
      newErrors.route = "Route is required";
    if (transportEnabled && !transportForm.stoppage)
      newErrors.stoppage = "Stoppage is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* ---------- SAVE ---------- */

  const handleSave = () => {
    if (!validateForm()) {
      alert("Please fill all mandatory fields");
      return;
    }
    const studentData = {
      id: editingStudent ? editingStudent.id : Date.now(),

      // ===== SCHOOL =====
      session: schoolForm.session,
      date: schoolForm.admissionDate,
      studentId: schoolForm.studentId,
      studentType: schoolForm.studentType,
      name: schoolForm.studentName,
      class: schoolForm.class,
      section: schoolForm.section,
      roll: schoolForm.rollNo,

      // ===== STUDENT =====
      contact: studentForm.contact,
      gender: studentForm.gender,
      dob: studentForm.dob,
      bloodGroup: studentForm.bloodGroup,
      area: studentForm.area,
      district: studentForm.district,
      state: studentForm.state,
      handicapped: studentForm.handicapped,
      handicappedType: studentForm.handicappedType,
      markOfIdentity: studentForm.markOfIdentity,
      bpl: studentForm.bplStatus,
      bplNumber: studentForm.bplNumber,
      pincode: studentForm.pincode,
      religion: studentForm.religion,
      category: studentForm.category,
      caste: studentForm.caste,
      aadhar: studentForm.aadharNo,
      bank: studentForm.nameOfTheBank,
      account: studentForm.bankAccountNo,
      ifsc: studentForm.IFSCCode,
      branch: studentForm.branchName,
      hostel: studentForm.hostelFacility,

      // ===== GUARDIAN =====
      fatherName: guardianForm.father,
      fatherQualification: guardianForm.fatherQualification,
      fatherOccupation: guardianForm.fatherOccupation,
      motherName: guardianForm.mother,
      motherQualification: guardianForm.motherQualification,
      motherOccupation: guardianForm.motherOccupation,
      guardian: guardianForm.guardian,
      relation: guardianForm.relationWithGuardian,
      mobile: guardianForm.mobile,
      email: guardianForm.email,
      presentAddress: guardianForm.presentAddress,
      permanentAddress: guardianForm.permanentAddress,

      // ===== TRANSPORT =====
      route: transportEnabled ? transportForm.route : "",
      stoppage: transportEnabled ? transportForm.stoppage : "",

      image: studentImage,

      // ===== DOCUMENTS =====
      documents: serializeDocuments(documents),
    };

    setStudents((prev) =>
      editingStudent
        ? prev.map((s) => (s.id === editingStudent.id ? studentData : s))
        : [...prev, studentData]
    );
    alert("Student details saved");
    navigate("/dashboard");
  };


  /* ---------- RESET ---------- */

  const handleReset = () => {
    setSchoolForm(initialSchool);
    setStudentForm(initialStudent);
    setGuardianForm(guardianDetails);
    setTransportForm(initialTransport);
    setTransportEnabled(false);
    setDocuments([]);
    setErrors({});
    setActiveTab("school");
  };

  const handleClose = () => {
    if (onClose) onClose();
    else navigate("/students");
  };

  /* ---------- DOCUMENT HANDLER ---------- */

  const handleDocumentUpload = (key, file) => {
    if (!file) return;
    setDocuments((prev) => ({ ...prev, [key]: file }));
  };

  const removeDocument = (key) => {
    setDocuments((prev) => ({ ...prev, [key]: null }));
  };

  /* ---------- ADDRESS HANDLER ---------- */

  const handleSameAddressToggle = (checked) => {
    setSameAsPresent(checked);

    setGuardianForm((p) => ({
      ...p,
      permanentAddress: checked ? p.presentAddress : "",
    }));
  };

  /* ---------- STUDENT IMAGE UPLOAD ---------- */

  const handleStudentImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setStudentImage(URL.createObjectURL(file));
    }
  };

  const formatDateDMY = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  return (
    <div className="flex flex-col bg-white border-l">

      {/* HEADER */}
      <div className="flex justify-between items-center px-4 py-3 border-b">
        <h2 className="font-semibold">Add Student</h2>
      </div>

      {/* TABS */}
      <div className="flex gap-2 px-4 py-3 border-b">
        {["school", "student", "guardian details", "transport", "documents"].map((t) => (
          <button
            key={t}
            onClick={() => { setActiveTab(t); setErrors({}); }}
            className={`px-4 py-1 rounded-full text-sm
              ${activeTab === t ? "bg-blue-600 text-white" : "bg-gray-100"}
            `}
          >
            {t.toUpperCase()}
          </button>
        ))}
      </div>

      {/* CONTENT */}
      <div className="p-4 flex-1 overflow-y-auto">

        {activeTab === "school" && (
          <form className="grid grid-cols-2 gap-4">
            <LabelSelect
              required
              label="Session"
              value={schoolForm.session}
              options={sessions.map(s => {
                const from = formatDateDMY(s.fromDate);
                const to = formatDateDMY(s.toDate);

                return {
                  id: `${from} to ${to}`,     // ✅ formatted value
                  name: `${from} to ${to}`,   // ✅ formatted label
                };
              })}
              optionLabel="name"
              optionValue="id"
              onChange={(e) =>
                setSchoolForm(p => ({ ...p, session: e.target.value }))
              }
            />

            <LabelInput required label="Student Name" value={schoolForm.studentName}
              error={errors.studentName}
              onChange={(e) => setSchoolForm(p => ({ ...p, studentName: e.target.value }))} />

            <LabelSelect
              required
              label="Student Type"
              value={schoolForm.studentType}
              options={studentType}
              optionLabel="name"
              optionValue="name"
              error={errors.studentType}
              onChange={(e) =>
                setSchoolForm(p => ({ ...p, studentType: e.target.value }))
              }
            />

            <LabelSelect
              required
              label="Class"
              value={schoolForm.class}
              options={classes}
              optionLabel="className"
              optionValue="className"
              error={errors.class}
              onChange={(e) =>
                setSchoolForm(p => ({ ...p, class: e.target.value }))
              }
            />

            <LabelInput required label="Admission Date" type="date"
              value={schoolForm.admissionDate}
              error={errors.admissionDate}
              onChange={(e) => setSchoolForm(p => ({ ...p, admissionDate: e.target.value }))} />

            <LabelSelect
              required
              label="Section"
              value={schoolForm.section}
              options={sections}
              optionLabel="sectionName"
              optionValue="sectionName"
              error={errors.section}
              onChange={(e) =>
                setSchoolForm(p => ({ ...p, section: e.target.value }))
              }
            />

            <LabelInput required label="Student ID" value={schoolForm.studentId}
              error={errors.studentId}
              onChange={(e) => setSchoolForm(p => ({ ...p, studentId: e.target.value }))}
              disabled
            />

            <LabelInput required label="Roll No" value={schoolForm.rollNo}
              error={errors.rollNo}
              onChange={(e) => setSchoolForm(p => ({ ...p, rollNo: e.target.value }))}
              disabled
            />
          </form>
        )}

        {activeTab === "student" && (
          <div className="space-y-4 flex justify-center">
            <form className="flex grid grid-cols-2 gap-4">

              <LabelInput
                label="Contact"
                type="number"
                value={studentForm.contact}
                error={errors.contact}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "");
                  if (value.length <= 10) {
                    setStudentForm((p) => ({ ...p, contact: value }));
                    // Realtime error check
                    if (value.length < 10) setErrors((prev) => ({ ...prev, contact: "Contact number must be 10 digits" }));
                    else setErrors((prev) => ({ ...prev, contact: "" }));
                  }
                }}
              />

              <LabelSelect
                required
                label="Gender"
                value={studentForm.gender}
                options={gender}
                optionLabel="name"
                optionValue="name"
                error={errors.gender}
                onChange={(e) =>
                  setStudentForm(p => ({ ...p, gender: e.target.value }))
                }
              />

              <LabelInput required label="DOB" type="date" value={studentForm.dob}
                error={errors.dob}
                onChange={(e) => setStudentForm(p => ({ ...p, dob: e.target.value }))} />

              <LabelInput label="Mark of Identity" value={studentForm.markOfIdentity}
                error={errors.markOfIdentity}
                onChange={(e) => setStudentForm(p => ({ ...p, markOfIdentity: e.target.value }))} />

              <LabelSelect
                label="Blood Group"
                value={studentForm.bloodGroup}
                options={bloodGroup}
                optionLabel="name"
                optionValue="name"
                error={errors.bloodGroup}
                onChange={(e) =>
                  setStudentForm(p => ({ ...p, bloodGroup: e.target.value }))
                }
              />

              <LabelSelect
                required
                label="Area"
                value={studentForm.area}
                options={area}
                optionLabel="name"
                optionValue="name"
                error={errors.area}
                onChange={(e) =>
                  setStudentForm(p => ({ ...p, area: e.target.value }))
                }
              />

              <LabelSelect
                required
                label="State"
                value={selectedStateId}
                options={stateOptions}
                optionLabel="name"
                optionValue="id"
                error={errors.state}
                onChange={(e) => {
                  setSelectedStateId(Number(e.target.value));
                  setSelectedDistrictId("");
                  setStudentForm(p => ({ ...p, state: e.target.value }));
                }}
              />

              {/* DISTRICT DROPDOWN */}
              <LabelSelect
                required
                label="District"
                value={selectedDistrictId}
                options={districtOptions}
                optionLabel="name"
                optionValue="id"
                error={errors.district}
                onChange={(e) => {
                  setSelectedDistrictId(Number(e.target.value));
                  setStudentForm(p => ({ ...p, district: e.target.value }));
                }}
              />

              <LabelSelect
                required
                label="Pincode"
                value={studentForm.pincode}
                options={pincode}
                optionLabel="number"
                optionValue="number"
                error={errors.pincode}
                onChange={(e) =>
                  setStudentForm(p => ({ ...p, pincode: e.target.value }))
                }
              />

              <LabelSelect
                label="Handicapped"
                value={studentForm.handicapped}
                options={handicapped}
                optionLabel="name"
                optionValue="name"
                error={errors.handicapped}
                onChange={(e) =>
                  setStudentForm((p) => ({
                    ...p,
                    handicapped: e.target.value,
                    handicappedType: e.target.value === "Yes" ? p.handicappedType : "",
                  }))
                }
              />

              <LabelSelect
                required
                label="BPL Card"
                value={studentForm.bplStatus}
                options={bpl}              // [{ name: "Yes" }, { name: "No" }]
                optionLabel="name"
                optionValue="name"
                error={errors.bplStatus}
                onChange={(e) =>
                  setStudentForm((p) => ({
                    ...p,
                    bplStatus: e.target.value,
                    bplNumber: e.target.value === "Yes" ? p.bplNumber : "", // reset if No
                  }))
                }
              />

              {studentForm.handicapped === "Yes" && (
                <LabelInput
                  label="Handicapped Type"
                  value={studentForm.handicappedType}
                  error={errors.handicappedType}
                  onChange={(e) =>
                    setStudentForm((p) => ({ ...p, handicappedType: e.target.value }))
                  }
                />
              )}

              {studentForm.bplStatus === "Yes" && (
                <LabelInput
                  required
                  type= "number"
                  label="BPL Number"
                  value={studentForm.bplNumber}
                  error={errors.bplNumber}
                  onChange={(e) =>
                    setStudentForm((p) => ({
                      ...p,
                      bplNumber: e.target.value,
                    }))
                  }
                />
              )}

              <LabelSelect
                label="Religion"
                value={studentForm.religion}
                options={religion}
                optionLabel="name"
                optionValue="name"
                error={errors.religion}
                onChange={(e) =>
                  setStudentForm(p => ({ ...p, religion: e.target.value }))
                }
              />

              <LabelSelect
                label="Category"
                value={studentForm.category}
                options={categories}
                optionLabel="name"
                optionValue="name"
                error={errors.category}
                onChange={(e) =>
                  setStudentForm(p => ({ ...p, category: e.target.value }))
                }
              />

              <LabelSelect
                label="Caste"
                value={studentForm.caste}
                options={caste}
                optionLabel="name"
                optionValue="name"
                error={errors.caste}
                onChange={(e) =>
                  setStudentForm(p => ({ ...p, caste: e.target.value }))
                }
              />

              <LabelInput
                label="Aadhar No"
                type="text"
                value={studentForm.aadharNo}
                error={errors.aadharNo}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "");
                  if (value.length <= 12) {
                    setStudentForm((p) => ({ ...p, aadharNo: value }));
                    // Realtime error check
                    if (value.length < 12) setErrors((prev) => ({ ...prev, aadharNo: "Aadhar number must be 12 digits" }));
                    else setErrors((prev) => ({ ...prev, aadharNo: "" }));
                  }
                }}
              />

              <LabelInput label="Name of the Bank" value={studentForm.nameOfTheBank}
                error={errors.nameOfTheBank}
                onChange={(e) => setStudentForm(p => ({ ...p, nameOfTheBank: e.target.value }))} />

              <LabelInput label="Bank Account No" type="number" value={studentForm.bankAccountNo}
                error={errors.bankAccountNo}
                onChange={(e) => setStudentForm(p => ({ ...p, bankAccountNo: e.target.value }))} />

              <LabelInput label="IFSC Code" value={studentForm.IFSCCode}
                error={errors.IFSCCode}
                onChange={(e) => setStudentForm(p => ({ ...p, IFSCCode: e.target.value }))} />

              <LabelInput label="Branch Name" value={studentForm.branchName}
                error={errors.branchName}
                onChange={(e) => setStudentForm(p => ({ ...p, branchName: e.target.value }))} />

              <LabelSelect required label="Hostel Facility" value={studentForm.hostelFacility}
                options={["Yes", "No"]}
                error={errors.hostelFacility}
                onChange={(e) => setStudentForm(p => ({ ...p, hostelFacility: e.target.value }))} />
            </form>
            <div className="w-1/4 flex flex-col items-center gap-2">
              <label className="text-sm font-medium text-gray-700">
                Student Image
              </label>

              <div className="w-32 h-32 border rounded flex items-center justify-center overflow-hidden bg-gray-100">
                {studentImage ? (
                  <img
                    src={studentImage}
                    alt="Student"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-xs text-gray-400">No Image</span>
                )}
              </div>

              <input
                type="file"
                accept="image/*"
                onChange={handleStudentImageUpload}
                className="text-xs"
              />
            </div>
          </div>
        )}

        {activeTab === "guardian details" && (
          <form className="grid grid-cols-2 gap-4">
            <LabelInput required label="Father Name" value={guardianForm.father}
              error={errors.father}
              onChange={(e) => setGuardianForm(p => ({ ...p, father: e.target.value }))} />

            <LabelInput label="Mother Name" value={guardianForm.mother}
              error={errors.mother}
              onChange={(e) => setGuardianForm(p => ({ ...p, mother: e.target.value }))} />

            <LabelInput label="Father Occupation" value={guardianForm.fatherOccupation}
              error={errors.fatherOccupation}
              onChange={(e) => setGuardianForm(p => ({ ...p, fatherOccupation: e.target.value }))} />

            <LabelInput label="Mother Occupation" value={guardianForm.motherOccupation}
              error={errors.motherOccupation}
              onChange={(e) => setGuardianForm(p => ({ ...p, motherOccupation: e.target.value }))} />

            <LabelInput label="Father Qualification" value={guardianForm.fatherQualification}
              error={errors.fatherQualification}
              onChange={(e) => setGuardianForm(p => ({ ...p, fatherQualification: e.target.value }))} />

            <LabelInput label="Mother Qualification" value={guardianForm.motherQualification}
              error={errors.motherQualification}
              onChange={(e) => setGuardianForm(p => ({ ...p, motherQualification: e.target.value }))} />

            <LabelInput label="Guardian" value={guardianForm.guardian}
              error={errors.guardian}
              onChange={(e) => setGuardianForm(p => ({ ...p, guardian: e.target.value }))} />

            <LabelInput label="Relation with Guardian" value={guardianForm.relationWithGuardian}
              error={errors.relationWithGuardian}
              onChange={(e) => setGuardianForm(p => ({ ...p, relationWithGuardian: e.target.value }))} />

            <LabelInput required
              label="Present Address"
              value={guardianForm.presentAddress}
              error={errors.presentAddress}
              onChange={(e) =>
                setGuardianForm((p) => ({
                  ...p,
                  presentAddress: e.target.value,
                  permanentAddress: sameAsPresent ? e.target.value : p.permanentAddress,
                }))
              }
            />

            <div className="w-full">
              <div className="flex flex-col items-center">
                <label className="flex items-center gap-1 text-sm text-gray-600">
                  <input
                    type="checkbox"
                    checked={sameAsPresent}
                    onChange={(e) => handleSameAddressToggle(e.target.checked)}
                  />
                  Same as Present
                </label>

                <LabelInput required
                  label="Permanent Address"
                  value={guardianForm.permanentAddress}
                  disabled={sameAsPresent}
                  error={errors.permanentAddress}
                  onChange={(e) =>
                    setGuardianForm((p) => ({ ...p, permanentAddress: e.target.value }))
                  }
                />
              </div>
            </div>

            <LabelInput
                label="Mobile"
                required
                type="number"
                value={studentForm.mobile}
                error={errors.mobile}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "");
                  if (value.length <= 10) {
                    setStudentForm((p) => ({ ...p, mobile: value }));
                    // Realtime error check
                    if (value.length < 10) setErrors((prev) => ({ ...prev, mobile: "Contact number must be 10 digits" }));
                    else setErrors((prev) => ({ ...prev, mobile: "" }));
                  }
                }}
              />

            <LabelInput label="Email" type="email" value={guardianForm.email}
              error={errors.email}
              onChange={(e) => setGuardianForm(p => ({ ...p, email: e.target.value }))} />
          </form>
        )}

        {activeTab === "transport" && (
          <div className="space-y-5">

            {/* Enable Transport */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={transportEnabled}
                onChange={(e) => setTransportEnabled(e.target.checked)}
              />
              <label className="font-medium text-gray-700">
                Enable Transport
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              {/* ROUTE */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Route
                </label>
                <select
                  disabled={!transportEnabled}
                  value={transportForm.route}
                  onChange={(e) =>
                    setTransportForm({
                      route: e.target.value,
                      stoppage: "",
                      fee: 0
                    })
                  }
                  className="w-full border rounded px-3 py-2"
                >
                  <option value="">Select Route</option>
                  {buses.map((bus) => (
                    <option key={bus.id} value={bus.route}>
                      {bus.route}
                    </option>
                  ))}
                </select>
              </div>

              {/* STOPPAGE */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Stoppage
                </label>
                <select
                  disabled={!transportEnabled || !transportForm.route}
                  value={transportForm.stoppage}
                  onChange={(e) =>
                    setTransportForm((prev) => ({
                      ...prev,
                      stoppage: e.target.value,
                      fee: selectedBus?.fees?.[e.target.value] || 0
                    }))
                  }
                  className="w-full border rounded px-3 py-2"
                >
                  <option value="">Select Stoppage</option>
                  {selectedBus?.stoppages.map((stop) => (
                    <option key={stop} value={stop}>
                      {stop}
                    </option>
                  ))}
                </select>
              </div>

              {/* BUS FEE */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Bus Fee (₹)
                </label>
                <input
                  type="number"
                  value={transportForm.fee || ""}
                  readOnly
                  placeholder="Auto-calculated"
                  className="w-1/4 text-center border rounded px-1 py-2 bg-gray-100 cursor-not-allowed"
                />
              </div>

            </div>
          </div>
        )}

        {activeTab === "documents" && (
          <div>

            {/* TRANSFER CERTIFICATE */}
            <div className="border p-3 rounded">
              <h4 className="text-sm font-semibold mb-2">Transfer Certificate</h4>
              <input
                type="file"
                onChange={(e) =>
                  handleDocumentUpload("transferCertificate", e.target.files[0])
                }
              />
              {documents.transferCertificate && (
                <div className="flex justify-between mt-2 text-sm">
                  <span>{documents.transferCertificate.name}</span>
                  <button
                    onClick={() => removeDocument("transferCertificate")}
                    className="text-red-600"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            {/* CLASS PASSING MARKSHEET */}
            <div className="border p-3 rounded">
              <h4 className="text-sm font-semibold mb-2">Class Passing Marksheet</h4>
              <input
                type="file"
                onChange={(e) =>
                  handleDocumentUpload("marksheet", e.target.files[0])
                }
              />
              {documents.marksheet && (
                <div className="flex justify-between mt-2 text-sm">
                  <span>{documents.marksheet.name}</span>
                  <button
                    onClick={() => removeDocument("marksheet")}
                    className="text-red-600"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            {/* MIGRATION CERTIFICATE */}
            <div className="border p-3 rounded">
              <h4 className="text-sm font-semibold mb-2">Migration Certificate</h4>
              <input
                type="file"
                onChange={(e) =>
                  handleDocumentUpload("migrationCertificate", e.target.files[0])
                }
              />
              {documents.migrationCertificate && (
                <div className="flex justify-between mt-2 text-sm">
                  <span>{documents.migrationCertificate.name}</span>
                  <button
                    onClick={() => removeDocument("migrationCertificate")}
                    className="text-red-600"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            {/* CHARACTER CERTIFICATE */}
            <div className="border p-3 rounded">
              <h4 className="text-sm font-semibold mb-2">Character Certificate</h4>
              <input
                type="file"
                onChange={(e) =>
                  handleDocumentUpload("characterCertificate", e.target.files[0])
                }
              />
              {documents.characterCertificate && (
                <div className="flex justify-between mt-2 text-sm">
                  <span>{documents.characterCertificate.name}</span>
                  <button
                    onClick={() => removeDocument("characterCertificate")}
                    className="text-red-600"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            {/* CASTE CERTIFICATE */}
            <div className="border p-3 rounded">
              <h4 className="text-sm font-semibold mb-2">Caste Certificate</h4>
              <input
                type="file"
                onChange={(e) =>
                  handleDocumentUpload("casteCertificate", e.target.files[0])
                }
              />
              {documents.casteCertificate && (
                <div className="flex justify-between mt-2 text-sm">
                  <span>{documents.casteCertificate.name}</span>
                  <button
                    onClick={() => removeDocument("casteCertificate")}
                    className="text-red-600"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
            {/* ACTIONS */}
            <div className="flex justify-end gap-3 px-4 py-3 border-t">
              {editingStudent ? "" : 
                <button onClick={handleReset} className="px-4 py-2 border rounded">
                Reset
              </button>
              }
              <button onClick={handleSave} className="px-6 py-2 bg-blue-600 text-white rounded">
                {editingStudent ? "Update" : "Add"}
              </button>
              {editingStudent ? "" : 
                  <button onClick={handleClose}
                  className="px-4 py-2 border border-red-500 text-red-600 rounded"
                >
                Close
              </button>
              }
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
