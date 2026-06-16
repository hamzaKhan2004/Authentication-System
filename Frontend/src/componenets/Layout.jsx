import Navbar from "./Navbar";

const Layout = ({ children }) => (
  <div className={`min-h-screen relative w-full overflow-hidden`}>
    <div className="aurora" />
    <Navbar />
    <main className="flex justify-center items-center px-5 py-10 min-h-[calc(100vh-100px)]">
      {children}
    </main>
  </div>
);
export default Layout;
