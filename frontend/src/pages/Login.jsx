import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post(
        "/auth/login",
        formData
      );

      localStorage.setItem(
        "token",
        response.data.token
      );

      navigate("/dashboard");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#020339] flex items-center justify-center">
      <form
        onSubmit={handleLogin}
        className="bg-[#541f5b] p-10 rounded-3xl w-[400px]"
      >
        <h1 className="text-4xl font-bold mb-10 text-center">
          Admin Login
        </h1>

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full p-4 rounded-xl text-black mb-6"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full p-4 rounded-xl text-black mb-6"
        />

        <button className="w-full bg-white text-black py-4 rounded-xl font-bold">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;