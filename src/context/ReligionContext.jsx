import { createContext, useContext, useState } from "react";

const ReligionContext = createContext();

export const ReligionProvider = ({ children }) => {
  const [religion, setReligion] = useState([
    { id: 1, name: "Hindu" },
    { id: 2, name: "Muslim" },
    { id: 3, name: "Christian" },
    { id: 4, name: "Sikh" }
  ]);

  return (
    <ReligionContext.Provider value={{ religion, setReligion }}>
      {children}
    </ReligionContext.Provider>
  );
};

export const useReligion = () => useContext(ReligionContext);
