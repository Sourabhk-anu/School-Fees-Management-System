export default function Section({ title, onClose, children }) {
  return (
    <div className="bg-white p-4 rounded shadow relative">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">{title}</h3>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 hover:text-red-600 text-xl font-bold"
          >
            ✕
          </button>
        )}
      </div>

      {children}
    </div>
  );
}
