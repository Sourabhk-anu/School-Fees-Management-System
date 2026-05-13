import { createContext, useContext, useState } from "react";

const HandicappedContext = createContext();

export const HandicappedProvider = ({ children }) => {
  const [handicapped, setHandicapped] = useState([
    { id: 1, name: "Yes" },
    { id: 2, name: "No" },
  ]);

  return (
    <HandicappedContext.Provider value={{ handicapped, setHandicapped }}>
      {children}
    </HandicappedContext.Provider>
  );
};

export const useHandicapped = () => useContext(HandicappedContext);
