import { createContext, useContext, useState } from "react";

const BplContext = createContext();

export const BplProvider = ({ children }) => {
  const [bpl, setBpl] = useState([
    { id: 1, name: "Yes" },
    { id: 2, name: "No" },
  ]);

  return (
    <BplContext.Provider value={{ bpl, setBpl }}>
      {children}
    </BplContext.Provider>
  );
};

export const useBpl = () => useContext(BplContext);
