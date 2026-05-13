import { createContext, useContext, useState } from "react";

const StateContext = createContext();

export const StateProvider = ({ children }) => {
  const [states, setStates] = useState([
    { id: 1, name: "Jharkhand" },
    { id: 2, name: "West Bengal" },
    { id: 3, name: "Odisha" },
    { id: 4, name: "Bihar" },
    { id: 5, name: "Chhattisgarh" },
    { id: 6, name: "Uttar Pradesh" }
  ]);

  return (
    <StateContext.Provider value={{ states, setStates }}>
      {children}
    </StateContext.Provider>
  );
};

export const useStateData = () => useContext(StateContext);
