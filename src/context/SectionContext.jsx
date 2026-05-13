import { createContext, useContext, useState } from "react";

const SectionContext = createContext();

export const SectionProvider = ({ children }) => {
  const [sections, setSections] = useState([{ id: 1, sectionName: "A" }, { id: 2, sectionName: "B" }]); 
  // example: ["A", "B", "C"]

  return (
    <SectionContext.Provider value={{ sections, setSections }}>
      {children}
    </SectionContext.Provider>
  );
};

export const useSection = () => useContext(SectionContext);
