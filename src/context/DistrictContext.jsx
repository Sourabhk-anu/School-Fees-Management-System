import { createContext, useContext, useState } from "react";

const DistrictContext = createContext();

export const DistrictProvider = ({ children }) => {
  const [districts, setDistricts] = useState([
    { id: 1, name: "Ranchi", stateId: 1 },
    { id: 2, name: "Dhanbad", stateId: 1 },
    { id: 3, name: "Jamshedpur", stateId: 1 },
    { id: 4, name: "Kolkata", stateId: 2 },
    { id: 5, name: "Siliguri", stateId: 2 },
  ]);

  return (
    <DistrictContext.Provider value={{ districts, setDistricts }}>
      {children}
    </DistrictContext.Provider>
  );
};

export const useDistrict = () => useContext(DistrictContext);
