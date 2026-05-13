import { useState } from "react";
import MenuButton from "../../../components/ui/MenuButton";

import Area from "./other/Area";
import BloodGroup from "./other/BloodGroup";
import Caste from "./other/Caste";
import Category from "./other/Category";
import District from "./other/District";
import Religion from "./other/Religion";
import StatePage from "./other/State";
import PinCode from "./other/PinCode";
import StudentType from "./other/StudentType";
import Gender from "./other/Gender";
import Session from "./other/Session"

export default function OtherDetails() {
  const [active, setActive] = useState(null);

  return (
    <div className="grid md:grid-cols-4 gap-4">
      {/* LEFT MENU */}
      <div className="bg-blue-200 p-4 rounded shadow space-y-2">
        <MenuButton label="Area" full onClick={() => setActive("area")} />
        <MenuButton label="Blood Group" full onClick={() => setActive("blood")} />
        <MenuButton label="Gender" full onClick={() => setActive("gender")} />    
        <MenuButton label="Caste" full onClick={() => setActive("caste")} />
        <MenuButton label="Category" full onClick={() => setActive("category")} />
        <MenuButton label="District" full onClick={() => setActive("district")} />
        <MenuButton label="Religion" full onClick={() => setActive("religion")} />
        <MenuButton label="State" full onClick={() => setActive("state")} />
        <MenuButton label="Pin Code" full onClick={() => setActive("pin")} />
        <MenuButton label="Student Type" full onClick={() => setActive("studentType")} />
        <MenuButton label="Session" full onClick={() => setActive("session")} />
      </div>

      {/* RIGHT CONTENT */}
      <div className="md:col-span-3 bg-white p-6 rounded shadow">
        {!active && (
          <p className="text-gray-500">
            Select an option from the left menu.
          </p>
        )}

        {active === "area" && <Area />}
        {active === "blood" && <BloodGroup />}
        {active === "gender" && <Gender />}
        {active === "caste" && <Caste />}
        {active === "category" && <Category />}
        {active === "district" && <District />}
        {active === "religion" && <Religion />}
        {active === "state" && <StatePage />}
        {active === "pin" && <PinCode />}
        {active === "studentType" && <StudentType />}
        {active === "session" && <Session />}
      </div>
    </div>
  );
}
