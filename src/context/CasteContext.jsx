import { createContext, useContext, useState } from "react";

const CasteContext = createContext();

export const CasteProvider = ({ children }) => {
  const [caste, setCaste] = useState([
    { id: 1, name: "Brahmins" },
    { id: 2, name: "Kshatriyas" },
    { id: 3, name: "Vaishyas" },
    { id: 4, name: "Shudras" }
  ]);

  return (
    <CasteContext.Provider value={{ caste, setCaste }}>
      {children}
    </CasteContext.Provider>
  );
};

export const useCaste = () => useContext(CasteContext);
