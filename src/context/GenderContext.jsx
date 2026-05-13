import { createContext, useContext, useState } from "react";

const GenderContext = createContext();

export const GenderProvider = ({ children }) => {
  const [gender, setGender] = useState([
    { id: 1, name: "Male" },
    { id: 2, name: "Female" },
    { id: 3, name: "Other" },
  ]);

  return (
    <GenderContext.Provider value={{ gender, setGender }}>
      {children}
    </GenderContext.Provider>
  );
};

export const useGender = () => useContext(GenderContext);
