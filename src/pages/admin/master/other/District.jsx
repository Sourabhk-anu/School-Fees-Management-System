import { useState } from "react";
import { useStateData } from "../../../../context/StateContext";
import { useDistrict } from "../../../../context/DistrictContext";

export default function District() {
  const { states } = useStateData();
  const { districts, setDistricts } = useDistrict();

  const [districtName, setDistrictName] = useState("");
  const [stateId, setStateId] = useState("");
  const [editId, setEditId] = useState(null);

  const handleSave = () => {
    const name = districtName.trim();
    if (!name || !stateId) return;

    // ✅ DUPLICATE CHECK (state-wise)
    const isDuplicate = districts.some(d =>
      d.stateId === Number(stateId) &&
      d.name.toLowerCase() === name.toLowerCase() &&
      d.id !== editId
    );

    if (isDuplicate) {
      alert("This district already exists for the selected state");
      return;
    }

    if (editId) {
      // UPDATE
      setDistricts(prev =>
        prev.map(d =>
          d.id === editId
            ? { ...d, name, stateId: Number(stateId) }
            : d
        )
      );
      setEditId(null);
    } else {
      // ADD
      setDistricts(prev => [
        ...prev,
        { id: Date.now(), name, stateId: Number(stateId) }
      ]);
    }

    setDistrictName("");
    setStateId("");
  };

  const groupedDistricts = states.map(state => ({
    stateId: state.id,
    stateName: state.name,
    districts: districts.filter(d => d.stateId === state.id),
  })).filter(g => g.districts.length > 0);

  return (
    <div className="border rounded bg-card px-5 py-10">
      <h3 className="text-lg font-semibold mb-4">District</h3>

      <div className="flex gap-2 mb-4">
        <select
          value={stateId}
          onChange={(e) => setStateId(Number(e.target.value))}
          className="border px-3 py-2 rounded w-2/4"
        >
          <option value="">Select State</option>
          {states.map(s => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>

        <input
          value={districtName}
          onChange={(e) => setDistrictName(e.target.value)}
          placeholder="Enter district"
          className="border px-3 py-2 rounded w-2/4"
        />

        <button
          onClick={handleSave}
          className="w-300 bg-blue-600 text-white px-4 py-2 rounded"
        >
          {editId ? "Update" : "Add"}
        </button>
      </div>

      <table className="w-full border text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-3 py-2 w-1/3">State</th>
            <th className="border px-3 py-2 w-1/3">District</th>
            <th className="border px-3 py-2 w-1/5">Action</th>
          </tr>
        </thead>
        <tbody>
          {groupedDistricts.map(group => (
            <tr key={group.stateId}>
              {/* STATE (DISTINCT) */}
              <td className="border px-3 py-2 text-center font-medium">
                {group.stateName}
              </td>

              {/* DISTRICTS */}
              <td className="border px-3 py-2">
                <div className="flex flex-col text-center flex-wrap gap-2 justify-center">
                  {group.districts.map(d => (
                    <span
                      key={d.id}
                      className="bg-gray-100 px-2 py-1 rounded text-sm"
                    >
                      {d.name}
                    </span>
                  ))}
                </div>
              </td>

              {/* ACTIONS */}
              <td className="border px-3 py-2">
                <div className="flex flex-col gap-2 items-center">
                  {group.districts.map(d => (
                    <div key={d.id} className="flex gap-2 ">
                      <button
                        onClick={() => {
                          setDistrictName(d.name);
                          setStateId(Number(d.stateId));
                          setEditId(d.id);
                        }}
                        className="bg-green-600 text-white px-2 py-1 rounded text-xs"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          setDistricts(prev => prev.filter(x => x.id !== d.id))
                        }
                        className="bg-red-600 text-white px-2 py-1 rounded text-xs"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
