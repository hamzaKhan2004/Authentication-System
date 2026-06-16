import { useState } from "react";

const Input = ({ type, placeholder, value, onChange, icon: Icon }) => {
  const [focus, setFocus] = useState(false);
  return (
    <label
      className={`group flex items-center gap-3 w-full px-4 py-3 my-2 rounded-xl border transition-all
      ${focus ? "border-indigo-500/70 shadow-[0_0_0_4px_rgba(99,102,241,0.15)]" : "border-[var(--border)]"}
      bg-white/40 dark:bg-white/5 backdrop-blur`}
    >
      {Icon && (
        <Icon className="text-[var(--muted)] group-focus-within:text-indigo-500 transition-colors" />
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        className="flex-1 bg-transparent outline-none text-[var(--fg)] placeholder:text-[var(--muted)]"
      />
    </label>
  );
};

export default Input;
