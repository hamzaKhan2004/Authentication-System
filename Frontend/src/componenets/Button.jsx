const Button = ({ children, type = "button", onClick }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className="
        w-full 
        bg-blue-600 
        hover:bg-blue-700 
        text-white 
        py-2 
        rounded-lg 
        transition
        cursor-pointer
      "
    >
      {children}
    </button>
  );
};

export default Button;
