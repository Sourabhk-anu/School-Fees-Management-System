import { createContext, useContext, useState } from "react";

const BusContext = createContext();

export const BusProvider = ({ children }) => {
  const [buses, setBuses] = useState([
    {
      id: 1,
      route: "Dhanbad → Ranchi",
      stoppages: ["Dumri", "Bagodar", "Hazaribagh"],
    },
    {
      id: 2,
      route: "Dhanbad → Bokaro",
      stoppages: ["Chandrapura", "Bokaro"],
    },
    {
      id: 3,
      route: "Ranchi → Deoghar",
      stoppages: ["Hazaribagh", "Giridih"],
    },
  ]);

  return (
    <BusContext.Provider value={{ buses, setBuses }}>
      {children}
    </BusContext.Provider>
  );
};

export const useBus = () => useContext(BusContext);
