import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-[250px] min-h-screen bg-[#541f5b] p-8">
      <h1 className="text-3xl font-bold mb-10">
        looksRight
      </h1>

      <div className="flex flex-col gap-6 text-lg">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/schools">Schools</Link>
        <Link to="/students">Students</Link>
        <Link to="/teachers">Teachers</Link>
      </div>

      <button
  onClick={() => {

    localStorage.removeItem("token");

    window.location.href = "/login";
  }}

  className="
  bg-red-500
  px-6
  py-3
  rounded-xl
  mt-10"
>

  Logout

</button>
    </div>
  );
};

export default Sidebar;