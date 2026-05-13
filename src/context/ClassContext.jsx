import { createContext, useContext, useState } from "react";

const ClassContext = createContext();

export const ClassProvider = ({ children }) => {
  const [classes, setClasses] = useState([
    { id: 1, className: "1" },
    { id: 2, className: "2" },
    { id: 3, className: "3" },
    { id: 4, className: "4" },
    { id: 5, className: "5" },
    { id: 6, className: "6" },

  ]);

  return (
    <ClassContext.Provider value={{ classes, setClasses }}>
      {children}
    </ClassContext.Provider>
  );
};

export const useClass = () => useContext(ClassContext);
