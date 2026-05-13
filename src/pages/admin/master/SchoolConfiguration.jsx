import { useState } from "react";

export default function SchoolConfiguration({ onClose }) {
  const [schools, setSchools] = useState([
    {
      id: 1,
      name: "ABC Public School",
      logo: null,
      pattern: "CBSE",
      address: "Ranchi, Jharkhand",
      copyright: "© 2025 ABC School",
      phone: "9876543210",
      email: "info@abcschool.com",
      website: "www.abcschool.com",
    },
  ]);

  const emptyForm = {
    id: null,
    name: "",
    logo: null,
    pattern: "",
    address: "",
    copyright: "",
    phone: "",
    email: "",
    website: "",
  };

  const [formData, setFormData] = useState(emptyForm);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleAdd = () => {
    setFormData(emptyForm);
    setIsEdit(false);
    setIsModalOpen(true);
  };

  const handleEdit = (school) => {
    setFormData(school);
    setIsEdit(true);
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogoChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, logo: URL.createObjectURL(file) });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isEdit) {
      setSchools(
        schools.map((s) => (s.id === formData.id ? formData : s))
      );
    } else {
      setSchools([...schools, { ...formData, id: Date.now() }]);
    }

    setIsModalOpen(false);
  };

  // 🔍 SEARCH FILTER
  const filteredSchools = schools.filter((school) => {
    const search = searchTerm.toLowerCase();
    return (
      school.name.toLowerCase().includes(search) ||
      school.pattern.toLowerCase().includes(search) ||
      school.address.toLowerCase().includes(search) ||
      school.phone.includes(search) ||
      school.email.toLowerCase().includes(search)
    );
  });

  return (
    <div className="bg-white p-6 rounded shadow">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 mb-4">
        <button
          onClick={onClose}
          className="px-3 py-1 rounded bg-red-500 text-white text-sm hover:bg-red-600"
        >
          ✕ Close
        </button>
        <div className="flex items-center gap-2">
          <h2 className="text-xl font-semibold">School Details</h2>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search school..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border px-3 py-2 rounded w-64"
          />
          <button
            onClick={handleAdd}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            + Add School
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-3 py-2">Logo</th>
              <th className="border px-3 py-2">School Name</th>
              <th className="border px-3 py-2">Pattern</th>
              <th className="border px-3 py-2">Address</th>
              <th className="border px-3 py-2">Phone</th>
              <th className="border px-3 py-2">Email</th>
              <th className="border px-3 py-2">Website</th>
              <th className="border px-3 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredSchools.length > 0 ? (
              filteredSchools.map((school) => (
                <tr key={school.id} className="text-center">
                  <td className="border px-3 py-2">
                    {school.logo ? (
                      <img
                        src={school.logo}
                        alt="logo"
                        className="h-12 w-12 object-cover mx-auto rounded"
                      />
                    ) : (
                      <span className="text-gray-400">No Logo</span>
                    )}
                  </td>
                  <td className="border px-3 py-2">{school.name}</td>
                  <td className="border px-3 py-2">{school.pattern}</td>
                  <td className="border px-3 py-2">{school.address}</td>
                  <td className="border px-3 py-2">{school.phone}</td>
                  <td className="border px-3 py-2">{school.email}</td>
                  <td className="border px-3 py-2">{school.website}</td>
                  <td className="border px-3 py-2">
                    <button
                      onClick={() => handleEdit(school)}
                      className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="8"
                  className="border px-3 py-6 text-center text-gray-500"
                >
                  No schools found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded w-full max-w-xl">
            <h3 className="text-lg font-semibold mb-4">
              {isEdit ? "Edit School" : "Add School"}
            </h3>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-3"
            >
              <input
                name="name"
                placeholder="School Name"
                value={formData.name}
                onChange={handleChange}
                className="border px-3 py-2 rounded"
                required
              />
              <input
                name="pattern"
                placeholder="Pattern"
                value={formData.pattern}
                onChange={handleChange}
                className="border px-3 py-2 rounded"
              />
              <input
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                className="border px-3 py-2 rounded"
              />
              <input
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="border px-3 py-2 rounded"
              />
              <input
                name="website"
                placeholder="Website"
                value={formData.website}
                onChange={handleChange}
                className="border px-3 py-2 rounded"
              />
              <textarea
                name="address"
                placeholder="Address"
                value={formData.address}
                onChange={handleChange}
                className="border px-3 py-2 rounded md:col-span-2"
              />

              <div className="md:col-span-2">
                <label className="block mb-1 font-medium">Logo</label>
                {formData.logo && (
                  <img
                    src={formData.logo}
                    alt="logo preview"
                    className="h-20 w-20 object-cover mb-2 rounded"
                  />
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoChange}
                  className="border px-3 py-2 rounded w-full"
                />
              </div>

              <div className="md:col-span-2 flex justify-end gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                  {isEdit ? "Update" : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
