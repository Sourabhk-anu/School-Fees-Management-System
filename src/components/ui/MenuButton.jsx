export default function MenuButton({
  label,
  active = false,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full flex items-center justify-between
        px-4 py-3 rounded-md text-sm font-medium
        transition-all duration-200
        ${
          active
            ? "bg-blue-600 text-white shadow"
            : "bg-blue-400 text-white text-lg hover:bg-gray-600"
        }
      `}
    >
      {label}
      <span className="text-xs opacity-60">›</span>
    </button>
  );
}
