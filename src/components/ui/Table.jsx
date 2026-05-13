export default function Table({ columns, data, onEdit }) {
  return (
    <div className="overflow-x-auto mt-4">
      <table className="min-w-full border text-sm">
        <thead className="bg-gray-100">
          <tr>
            {columns.map((col) => (
              <th key={col} className="border px-3 py-2">
                {col}
              </th>
            ))}
            {onEdit && <th className="border px-3 py-2">Action</th>}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              {columns.map((col) => (
                <td key={col} className="border px-3 py-2">
                  {row[col]}
                </td>
              ))}
              {onEdit && (
                <td className="border px-3 py-2 text-center">
                  <button
                    onClick={() => onEdit(i)}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
