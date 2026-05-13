import { createContext, useContext, useState } from "react";

const PincodeContext = createContext();

export const PincodeProvider = ({ children }) => {
  const [pincode, setPincode] = useState([
    { id: 1, number: "826001" },
    { id: 2, number: "834001" },
    { id: 3, number: "831001" },
    { id: 4, number: "835217" },
    { id: 5, number: "826002" },
    { id: 6, number: "834002" },
  ]);

  return (
    <PincodeContext.Provider value={{ pincode, setPincode }}>
      {children}
    </PincodeContext.Provider>
  );
};

export const usePincode = () => useContext(PincodeContext);
