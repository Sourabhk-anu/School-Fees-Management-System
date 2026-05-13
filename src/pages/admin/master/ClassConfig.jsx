import { useState } from 'react';
import Class from '../master/Class';
import Section from '../master/Section'
import MenuButton from '../../../components/ui/MenuButton';

export default function ClassConfiguration() {

  const [active, setActive] = useState(null);

  return (
    <div className="p-4">
          <h2 className="text-xl font-semibold mb-4">Class Configuration</h2>
    
          <div className="grid md:grid-cols-4 gap-6">
            {/* LEFT MENU */}
            <div className="bg-white p-4 rounded shadow space-y-2">
              <MenuButton label="Class" active={active === "class"} onClick={() => setActive("class")} />
              <MenuButton label="Section" active={active === "section"} onClick={() => setActive("section")} />
            </div>
    
            {/* RIGHT CONTENT */}
            <div className="md:col-span-3">
              {active === "class" && <Class onClose={() => setActive(null)} />}
              {active === "section" && <Section onClose={() => setActive(null)} />}

              {!active && (
                <div className="bg-white p-6 rounded shadow text-gray-500">
                  Select an option from the left menu.
                </div>
              )}
            </div>
          </div>
        </div>
      );
}
