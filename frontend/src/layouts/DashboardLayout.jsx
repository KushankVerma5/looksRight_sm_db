import Sidebar from "../components/Sidebar";

const DashboardLayout = ({ children }) => {
  return (
    <div className="flex bg-[#020339] text-white min-h-screen">
      <Sidebar />

      <div className="flex-1 p-10">
        {children}
      </div>
    </div>
  );
};

export default DashboardLayout;