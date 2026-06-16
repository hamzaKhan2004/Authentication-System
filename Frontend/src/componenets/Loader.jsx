const Loader = () => (
  <div className="w-full h-screen flex items-center justify-center">
    <div className="relative w-16 h-16">
      <div className="absolute inset-0 rounded-full border-2 border-indigo-500/20" />
      <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-indigo-500 animate-spin" />
      <div className="absolute inset-2 rounded-full border-2 border-transparent border-t-pink-500 animate-spin [animation-duration:1.4s]" />
    </div>
  </div>
);
export default Loader;
