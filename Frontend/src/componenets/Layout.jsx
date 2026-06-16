import Navbar from "./Navbar";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen dark:bg-zinc-800 dark:text-zinc-200 dark:border-zinc-700">
      <Navbar />

      <main className="flex justify-center items-center p-5">{children}</main>
    </div>
  );
};

export default Layout;
