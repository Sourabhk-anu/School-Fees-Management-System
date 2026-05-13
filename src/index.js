import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { BusProvider } from './context/BusContext';
import { ClassProvider } from './context/ClassContext'
import { SectionProvider } from './context/SectionContext'
import { StateProvider } from './context/StateContext'
import { CategoryProvider } from './context/CategoryContext'
import { GenderProvider } from './context/GenderContext'
import { ReligionProvider } from './context/ReligionContext'
import { SessionProvider } from './context/SessionContext'
import { StudentTypeProvider } from './context/StudentTypeContext'
import { BloodGroupProvider } from './context/BloodGroupContext'
import { CasteProvider } from './context/CasteContext'
import { StudentProvider } from './context/StudentContext'
import { PincodeProvider } from './context/PincodeContext'
import { HandicappedProvider } from './context/HandicappedContext'
import { DistrictProvider } from './context/DistrictContext'
import { BplProvider } from './context/BPLContext'
import { AreaProvider } from './context/AreaContext'

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
    <AreaProvider>
    <BplProvider>
    <DistrictProvider>
    <HandicappedProvider>
    <PincodeProvider>
    <StudentProvider>
    <CasteProvider>
    <BloodGroupProvider>
    <StudentTypeProvider>
    <SessionProvider>
    <ReligionProvider>
    <GenderProvider>
    <CategoryProvider>
    <StateProvider>
    <ClassProvider>
    <SectionProvider>
    <BusProvider>
      <App />
    </BusProvider>
    </SectionProvider>
    </ClassProvider>
    </StateProvider>
    </CategoryProvider>
    </GenderProvider>
    </ReligionProvider>
    </SessionProvider>
    </StudentTypeProvider>
    </BloodGroupProvider>
    </CasteProvider>
    </StudentProvider>
    </PincodeProvider>
    </HandicappedProvider>
    </DistrictProvider>
    </BplProvider>
    </AreaProvider>
    </BrowserRouter>
  </React.StrictMode>
);
