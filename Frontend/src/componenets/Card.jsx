const Card = ({ title, children, className = "" }) => {
  return (
    <div
      className={`
        w-full
        max-w-md
        p-8
        rounded-2xl
        shadow-lg
        border
        bg-zinc-50
        space-y-4
      dark:bg-zinc-800 dark:text-zinc-200 dark:border-zinc-700
        ${className}
      `}
    >
      {title && <h1 className="text-2xl font-bold text-center">{title}</h1>}
      {children}
    </div>
  );
};

export default Card;
