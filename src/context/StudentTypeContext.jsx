import { createContext, useContext, useState } from "react";

const StudentTypeContext = createContext();

export const StudentTypeProvider = ({ children }) => {
  const [studentType, setStudentType] = useState([
    {
      id: 1,
      name: "Regular"
    },
    {
      id: 2,
      name: "Non Attending"
    },
  ]);

  return (
    <StudentTypeContext.Provider value={{ studentType, setStudentType }}>
      {children}
    </StudentTypeContext.Provider>
  );
};

export const useStudentType = () => useContext(StudentTypeContext);
