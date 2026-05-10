import { Link } from "react-router-dom";

const Navbar = () => {

  const token =
    localStorage.getItem("token");

  return (

    <nav className="
    flex
    justify-between
    items-center
    px-10
    py-6">

      <h1 className="
      text-4xl
      font-bold">

        looksRight

      </h1>

      <div className="
      flex
      gap-8
      text-lg
      items-center">

        <Link to="/">Home</Link>

        <Link to="/dashboard">
          Dashboard
        </Link>

        <Link to="/schools">
          Schools
        </Link>

        <Link to="/students">
          Students
        </Link>

        <Link to="/teachers">
          Teachers
        </Link>

        {!token && (

          <>
            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>
          </>

        )}

      </div>

    </nav>
  );
};

export default Navbar;