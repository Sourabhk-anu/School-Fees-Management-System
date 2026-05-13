import { useState } from "react";

/* ===== ICONS ===== */
import {
  FaCogs,
  FaSchool,
  FaChalkboardTeacher,
  FaLayerGroup,
  FaBus,
  FaUserGraduate,
  FaMapMarkerAlt,
  FaTint,
  FaUsers,
  FaCity,
  FaPrayingHands,
  FaFlag,
  FaHashtag,
  FaUserTag,
  FaListUl,
} from "react-icons/fa";

import { IoAddOutline } from "react-icons/io5";
import { MdDelete } from "react-icons/md";

/* ===== MASTER PAGES ===== */
import SchoolConfiguration from "./master/SchoolConfiguration";
import Class from "./master/Class";
import Section from "./master/Section";

/* ===== OTHER DETAILS ===== */
import Area from "./master/other/Area";
import BloodGroup from "./master/other/BloodGroup";
import Gender from "./master/other/Gender"
import Caste from "./master/other/Caste";
import Category from "./master/other/Category";
import District from "./master/other/District";
import Religion from "./master/other/Religion";
import State from "./master/other/State";
import PinCode from "./master/other/PinCode";
import StudentType from "./master/other/StudentType";
import Session from "./master/other/Session";

/* ===== OTHER CONFIG ===== */
import BusConfiguration from "./master/BusConfig";
import StudentDetailsForm from "./StudentForm";
import StudentsDetails from "./StudentDetails";
import DeletedStudents from "./DeletedStudents";
import StudentRollUpdate from "./StudentRollUpdate";

export default function Configuration() {
  const [activePage, setActivePage] = useState("");
  const [students, setStudents] = useState([]);
  const [activeHeader, setActiveHeader] = useState("");

  const [toggle, setToggle] = useState({
    master: false,
    schoolConfig: false,
    classConfig: false,
    otherDetails: false,
    busConfig: false,
    studentDetails: false,
  });

  const handleAddStudent = (studentData) => {
    alert("✅ Student Details Saved");
    setStudents(prev => [...prev, studentData]);
  };

  /* ===== TOGGLE HEADER ===== */
  const ToggleHeader = ({
    label,
    icon: Icon,
    keyName,
    className = "",
    hover = true,
  }) => {
    const baseClasses = `
      flex justify-between items-center cursor-pointer
      px-3 py-2 rounded
      font-semibold text-sm
      text-mutedText
    `;

    const hoverClasses = hover
      ? "hover:text-primary hover:bg-sidebar transition-colors"
      : "";

    const handleToggle = () => {
      // If switching to a different header group, close the active page
      if (activeHeader && activeHeader !== keyName) {
        setActivePage(null); // close right panel
      }

      // Set the active header
      setActiveHeader(keyName);

      // Toggle the header itself
      setToggle({ ...toggle, [keyName]: !toggle[keyName] });
    };

    return (
      <div
        onClick={handleToggle}
        className={`${baseClasses} ${hoverClasses} ${className}`}
      >
        <div className="flex items-center gap-2">
          {Icon && <Icon size={14} />}
          <span>{label}</span>
        </div>
        <span className="text-xs">{toggle[keyName] ? "▲" : "▼"}</span>
      </div>
    );
  };

  /* ===== SIDEBAR BUTTON ===== */
  const ConfigButton = ({ label, icon: Icon, active, onClick }) => (
    <button
      onClick={onClick}
      className={`
        w-full py-2 px-3 text-sm
      transition flex items-center gap-2 hover:bg-primary
        ${active
          ? "bg-primary text-white"
          : "bg-sidebar text-white hover:bg-sidebar"
        }
      `}
    >
      {Icon && <Icon size={14} />}
      <span>{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-sidebarMuted">

      {/* ================= LEFT PANEL ================= */}
      <div className="w-1/5 bg-sidebarMuted overflow-y-auto">

        {/* ================= MASTER SETUP ================= */}
        <ToggleHeader
          label="Master Setup"
          icon={FaCogs}
          keyName="master"
          hover={false}
          className="bg-sidebar hover:bg-sidebarHover hover:text-background"
        />

        {toggle.master && (
          <div className="bg-sidebarMuted">

            {/* SCHOOL CONFIG */}
            <div className="bg-sidebarHover px-5">
              <ToggleHeader
                label="School Configuration"
                icon={FaSchool}
                keyName="schoolConfig"
              />
              {toggle.schoolConfig && (
                <div className="">
                  <ConfigButton
                    label="School Details"
                    icon={FaSchool}
                    active={activePage === "school"}
                    onClick={() => {
                      setActivePage(null); // close current page first
                      setTimeout(() => setActivePage("school"), 0); // open new page
                    }}
                  />
                </div>
              )}
            </div>

            {/* CLASS CONFIG */}
            <div className="bg-sidebarHover px-5">
              <ToggleHeader
                label="Class Configuration"
                icon={FaChalkboardTeacher}
                keyName="classConfig"
              />
              {toggle.classConfig && (
                <div className="space-y-1">
                  <ConfigButton
                    label="Class"
                    icon={FaLayerGroup}
                    active={activePage === "class"}
                    onClick={() => setActivePage("class")}
                  />
                  <ConfigButton
                    label="Section"
                    icon={FaLayerGroup}
                    active={activePage === "section"}
                    onClick={() => setActivePage("section")}
                  />
                </div>
              )}
            </div>

            {/* OTHER DETAILS */}
            <div className="bg-sidebarHover px-5">
              <ToggleHeader
                label="Other Details"
                icon={FaUsers}
                keyName="otherDetails"
              />
              {toggle.otherDetails && (
                <div className="ml-2 mt-2 grid grid-cols-2 gap-1">
                  <ConfigButton label="Area" icon={FaMapMarkerAlt} active={activePage === "area"} onClick={() => setActivePage("area")} />
                  <ConfigButton label="Blood Group" icon={FaTint} active={activePage === "blood"} onClick={() => setActivePage("blood")} />
                  <ConfigButton label="Gender" icon={FaTint} active={activePage === "gender"} onClick={() => setActivePage("gender")} />
                  <ConfigButton label="Caste" icon={FaUsers} active={activePage === "caste"} onClick={() => setActivePage("caste")} />
                  <ConfigButton label="Category" icon={FaUsers} active={activePage === "category"} onClick={() => setActivePage("category")} />
                  <ConfigButton label="District" icon={FaCity} active={activePage === "district"} onClick={() => setActivePage("district")} />
                  <ConfigButton label="Religion" icon={FaPrayingHands} active={activePage === "religion"} onClick={() => setActivePage("religion")} />
                  <ConfigButton label="State" icon={FaFlag} active={activePage === "state"} onClick={() => setActivePage("state")} />
                  <ConfigButton label="Pin Code" icon={FaHashtag} active={activePage === "pincode"} onClick={() => setActivePage("pincode")} />
                  <ConfigButton label="Student Type" icon={FaUserTag} active={activePage === "studentType"} onClick={() => setActivePage("studentType")} />
                  <ConfigButton label="Session" icon={FaUserTag} active={activePage === "session"} onClick={() => setActivePage("session")} />
                </div>
              )}
            </div>

            {/* BUS CONFIG */}
            <div className="bg-sidebarHover px-5">
              <ToggleHeader
                label="Bus Configuration"
                icon={FaBus}
                keyName="busConfig"
              />
              {toggle.busConfig && (
                <div className="mt-2">
                  <ConfigButton
                    label="Bus Details"
                    icon={FaBus}
                    active={activePage === "bus"}
                    onClick={() => setActivePage("bus")}
                  />
                </div>
              )}
            </div>

          </div>
        )}

        {/* ================= STUDENT DETAILS (OUTSIDE MASTER) ================= */}
        <ToggleHeader
          label="Student"
          icon={FaUserGraduate}
          keyName="studentDetails"
          hover={false}
          className="bg-sidebar hover:bg-sidebarHover text-mutedText hover:text-background"
        />

        {toggle.studentDetails && (
          <div className="bg-sidebarMuted">
            <ConfigButton
              label="Add Students"
              icon={IoAddOutline}
              active={activePage === "studentDetails"}
              onClick={() => setActivePage("studentDetails")}
            />
            <ConfigButton
              label="Student List"
              icon={FaListUl}
              active={activePage === "studentsList"}
              onClick={() => setActivePage("studentsList")}
            />
            <ConfigButton
              label="Deleted Students"
              icon={MdDelete}
              active={activePage === "studentsDeleted"}
              onClick={() => setActivePage("studentsDeleted")}
            />
            <ConfigButton
              label="Roll Number Update"
              icon={FaHashtag}
              active={activePage === "rollUpdate"}
              onClick={() => setActivePage("rollUpdate")}
            />
          </div>
        )}
      </div>

      {/* ================= RIGHT PANEL ================= */}
      <div className="w-full p-4 overflow-y-auto bg-background">
        {activePage === "school" && <SchoolConfiguration onClose={() => setActivePage(null)} />}
        {activePage === "class" && <Class onClose={() => setActivePage(null)} />}
        {activePage === "section" && <Section onClose={() => setActivePage(null)} />}

        {activePage === "area" && <Area onClose={() => setActivePage(null)} />}
        {activePage === "blood" && <BloodGroup onClose={() => setActivePage(null)} />}
        {activePage === "gender" && <Gender onClose={() => setActivePage(null)} />}
        {activePage === "caste" && <Caste onClose={() => setActivePage(null)} />}
        {activePage === "category" && <Category onClose={() => setActivePage(null)} />}
        {activePage === "district" && <District onClose={() => setActivePage(null)} />}
        {activePage === "religion" && <Religion onClose={() => setActivePage(null)} />}
        {activePage === "state" && <State onClose={() => setActivePage(null)} />}
        {activePage === "pincode" && <PinCode onClose={() => setActivePage(null)} />}
        {activePage === "studentType" && <StudentType onClose={() => setActivePage(null)} />}
        {activePage === "session" && <Session onClose={() => setActivePage(null)} />}

        {activePage === "bus" && <BusConfiguration onClose={() => setActivePage(null)} />}
        {activePage === "studentDetails" && (
          <StudentDetailsForm
            onClose={() => setActivePage(null)}
            onSave={handleAddStudent}
          />
        )}
        {activePage === "studentsList" && (
          <StudentsDetails onClose={() => setActivePage(null)} students={students} />
        )}
        {activePage === "studentsDeleted" && (
          <DeletedStudents onClose={() => setActivePage(null)} students={students} />
        )}
        {activePage === "rollUpdate" && (
          <StudentRollUpdate onClose={() => setActivePage(null)} />
        )}
      </div>
    </div>
  );
}
