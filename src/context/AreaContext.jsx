import { createContext, useContext, useState } from "react";

const AreaContext = createContext();

export const AreaProvider = ({ children }) => {
  const [area, setArea] = useState([
    { id: 1, name: "Dhanbad" },
    { id: 2, name: "Ranchi" },
    { id: 3, name: "Jamshedpur" },
    { id: 4, name: "Bokaro" },
    { id: 5, name: "Hatia" }
  ]);

  return (
    <AreaContext.Provider value={{ area, setArea }}>
      {children}
    </AreaContext.Provider>
  );
};

export const useArea = () => useContext(AreaContext);
