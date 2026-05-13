import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

import Configuration from "./pages/admin/Configuration";

import ClassConfiguration from "./pages/admin/master/ClassConfig";
import SectionConfiguration from "./pages/admin/master/OtherDetails";
import SchoolConfiguration from "./pages/admin/master/SchoolConfiguration";

import ProtectedRoute from "./routes/ProtectedRoute";

import StudentDetails from "./pages/admin/StudentDetails";
import AddStudent from "./pages/admin/StudentForm";
import BusConfig from "./pages/admin/master/BusConfig"
import DeletedStudents from "./pages/admin/DeletedStudents";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route element={<ProtectedRoute />}>
      <Route path="/dashboard" element={<Dashboard />}>
        <Route index element={<Navigate to="configuration" />} />

        <Route path="configuration" element={<Configuration />} />
        <Route path="configuration/class" element={<ClassConfiguration />} />
        <Route path="configuration/otherdetails" element={<SectionConfiguration />} />
        <Route path="configuration/school" element={<SchoolConfiguration />} />
        
      </Route>
      <Route path="/bus-config" element={<BusConfig />} />
      <Route path="/students" element={<StudentDetails />} />
      <Route path="/students/add" element={<AddStudent />} />
      <Route path="/students/deleted" element={<DeletedStudents />} />
      </Route>
    </Routes>
  );
}

export default App;
