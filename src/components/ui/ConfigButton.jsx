export default function ConfigButton({ label, onClick, active }) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full text-left px-3 py-2 rounded text-sm font-medium
        transition-all duration-200
        ${
          active
            ? "bg-blue-600 text-white shadow"
            : "bg-blue hover:bg-blue-100 border"
        }
      `}
    >
      {label}
    </button>
  );
}
