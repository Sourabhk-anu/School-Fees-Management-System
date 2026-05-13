export default function Input({
  name,
  value,
  onChange,
  placeholder,
  type = "text",
}) {
  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) =>
        onChange((prev) => ({
          ...prev,
          [name]: e.target.value,
        }))
      }
      className="border px-3 py-2 rounded w-full"
    />
  );
}
