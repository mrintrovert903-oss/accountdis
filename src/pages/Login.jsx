import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../API";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async () => {
    try {
      const res = await API.post("api/auth/login", form);
      localStorage.setItem("token", res.data.token);
      navigate("/profile");
      toast.success("Login successful!");

    } catch (err) {
      setError("Invalid email or password");
        toast.error(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-start justify-center p-6 bg-gray-100">
      <div className="w-full max-w-sm  border border-gray-300 px-3 py-4">
        <h2 className="text-2xl font-bold mb-2">
          Signin to your <br /> PopX account
        </h2>
        <p className="text-gray-500 text-base mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <label className="text-sm text-primary text-purple-600 font-medium">Email Address</label>
        <input
          name="email"
          onChange={handleChange}
          placeholder="Enter email address"
          className="w-full border rounded-md p-3 mt-1 mb-4"
        />

        <label className="text-sm text-primary text-purple-600 font-medium">Password</label>
        <input
          type="password"
          name="password"
          onChange={handleChange}
          placeholder="Enter password"
          className="w-full border rounded-md p-3 mt-1 mb-4"
        />

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          onClick={handleLogin}
          className="w-full bg-primary font-medium bg-violet-600 py-3 rounded-md mt-4 text-white hover:bg-violet-700 transition mb-56"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;
