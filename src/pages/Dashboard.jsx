import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Configuration from "./admin/Configuration";
import schoolImage from "../assets/school.jpg"

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [showConfig, setShowConfig] = useState(true);

  if (!user) {
    navigate("/");
    return null;
  }

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div>
      <div className="absolute inset-0 bg-cover bg-center"
        // style={{ backgroundImage: `url(${schoolImage})`}}
      >
      {/* <img src={schoolImage} alt="school Image" /> */}

      {/* ================= HEADER ================= */}
      <header className="bg-sidebar text-white flex items-center justify-between px-6 py-3 border-b border-border">
        <h1 className="font-semibold text-lg tracking-wide">
          {user.role.toUpperCase()} Dashboard
        </h1>

        <button
          onClick={logout}
          className="
            bg-primary
            text-white
            px-4
            py-1.5
            rounded-md
            text-sm
            font-medium
            transition
            hover:opacity-90
            focus:outline-none
            focus:ring-2
            focus:ring-primary
            focus:ring-offset-2
            focus:ring-offset-sidebar
          "
        >
          Logout
        </button>
      </header>

      {/* ================= CONFIG BUTTON (LEFT, BELOW HEADER) ================= */}
      <div className="bg-background">
        <button
          onClick={() => setShowConfig(!showConfig)}
          className="
            bg-primary
            text-white
            px-5
            py-2
            text-lg
            font-semibold
            transition
            hover:opacity-90
            focus:outline-none
            focus:ring-2
            focus:ring-primary
            w-1/6
          "
        >
          Configuration
        </button>
      </div>

      {/* ================= CONTENT ================= */}
      <main className="h-[calc(100vh-112px)]">
        {showConfig ? (
          <Configuration />
        ) : (
          <div className="flex items-center justify-center h-full text-mutedText">
            <p>
              Click <span className="text-primary font-medium">Configuration</span> to manage settings
            </p>
          </div>
        )}
      </main>
      </div>
    </div>
  );
}
