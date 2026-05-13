import { createContext, useContext, useState } from "react";

const SessionContext = createContext();

export const SessionProvider = ({ children }) => {
  const [sessions, setSessions] = useState([
    {
      id: 1,
      fromDate: "2025-04-01",
      toDate: "2026-02-31",
    },
    {
      id: 2,
      fromDate: "2024-02-01",
      toDate: "2025-03-31",
    },
  ]);

  return (
    <SessionContext.Provider value={{ sessions, setSessions }}>
      {children}
    </SessionContext.Provider>
  );
};

export const useSession = () => useContext(SessionContext);
