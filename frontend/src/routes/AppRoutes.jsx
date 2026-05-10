import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import Register from "../pages/Register";
import ProtectedRoute from "../components/ProtectedRoute";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Schools from "../pages/Schools";
import Students from "../pages/Students";
import Teachers from "../pages/Teachers";

const AppRoutes = () => {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
           path="/register"
           element={<Register />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
          </ProtectedRoute>
          }
        />

        <Route
          path="/schools"
          element={<Schools />}
        />

        <Route
          path="/students"
          element={<Students />}
        />

        <Route
          path="/teachers"
          element={<Teachers />}
        />

      </Routes>

    </BrowserRouter>
  );
};

export default AppRoutes;