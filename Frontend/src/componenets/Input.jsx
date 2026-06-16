const Input = ({ type, placeholder, value, onChange }) => {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="
        w-full
        border
        border-gray-300
        p-3
        my-2
        rounded-lg
        outline-none
        focus:ring-2
        focus:ring-blue-500
      "
    />
  );
};

export default Input;
