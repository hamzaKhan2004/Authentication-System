const Toast = ({ message, type, onClose }) => {
  return (
    <div
      className={`
        fixed
        top-6
        right-6
        min-w-[300px]
        max-w-sm
        p-4
        rounded-2xl
        z-50
        flex
        items-center
        gap-3
        animate-fade
        backdrop-blur-2xl
        border
        shadow-2xl
        
        ${
          type === "success"
            ? "bg-green-500/15 border-green-500/30 shadow-green-500/20 text-green-400"
            : "bg-red-500/15 border-red-500/30 shadow-red-500/20 text-red-400"
        }
      `}
    >
      <span
        onClick={onClose}
        className="text-2xl cursor-pointer hover:scale-110 transition-transform"
      >
        {type === "success" ? "✓" : "✕"}
      </span>

      <div>
        <h4 className="font-semibold">
          {type === "success" ? "Success" : "Error"}
        </h4>

        <p className="text-sm opacity-80">{message}</p>
      </div>
    </div>
  );
};

export default Toast;
