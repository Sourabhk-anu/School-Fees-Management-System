import { createContext, useContext, useState } from "react";

const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const [students, setStudents] = useState([
    // {
    //   id: 1,
    //   studentId: "20261001",
    //   name: "Rahul Kumar",
    //   class: "2",
    //   section: "A",
    //   // session: "2025-04-01 to 2026-03-31",
    //   gender: "Male",
    //   dob: "01-11-2000",
    //   area: "Dhanbad",
    //   state: "Jharkhand",
    //   district: "Giridih",
    //   pincode: "826001",
    //   hostel: "yes",
    //   phone: "9876543210",
    //   roll: "1",
    //   markOfIdentity: "Right Eyeborw Cut",
    //   bpl: "38973933",
    //   pincode: "892179",
    //   category: "ajhdgjh",
    //   caste: "zjzkjznk"

    // },
    // {
    //   id: 2,
    //   studentId: "20261002",
    //   name: "Anjali Singh",
    //   class: "6",
    //   section: "B",
    //   // session: "2025-04-01 to 2026-03-31",
    //   gender: "Female",
    //   phone: "9123456789",
    //   roll: "1",
    // },
  ]);
  const [deletedStudents, setDeletedStudents] = useState([]);

  return (
    <StudentContext.Provider
      value={{
        students,
        setStudents,
        deletedStudents,
        setDeletedStudents,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};

export const useStudents = () => useContext(StudentContext);
