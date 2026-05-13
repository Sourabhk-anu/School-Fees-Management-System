import { createContext, useContext, useState } from "react";

const BloodGroupContext = createContext();

export const BloodGroupProvider = ({ children }) => {
  const [bloodGroup, setBloodGroup] = useState([
    { id: 1, name: "A Positive" }, 
    { id: 2, name: "A Negative" },
    { id: 3, name: "B Positive" }, 
    { id: 4, name: "B Negative" },
    { id: 5, name: "O Positive" }, 
    { id: 6, name: "O Negative" },
]); 

  return (
    <BloodGroupContext.Provider value={{ bloodGroup, setBloodGroup }}>
      {children}
    </BloodGroupContext.Provider>
  );
};

export const useBloodGroup = () => useContext(BloodGroupContext);
