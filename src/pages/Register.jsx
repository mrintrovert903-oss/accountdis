// import React from 'react'

// const Register = () => {
//   return (
//     <div>
//         <h1>Create your PopX Account</h1>
//         <form className='flex flex'> 
//             <input type="text" placeholder='Name' className='border p-2 rounded-md w-96 mb-4'/>
//             <input type="email" placeholder='Email' className='border p-2 rounded-md w-96 mb-4'/>
//             <input type="password" placeholder='Password' className='border p-2 rounded-md w-96 mb-4'/>
//             <button className='w-96 bg-purple-600 text-white py-3 rounded-md font-semibold hover:bg-purple-700 transition'>Register</button>
//         </form>
//     </div>
//   )
// }

// export default Register

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../API";
import { toast } from "react-toastify";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    company: "",
    agency: "yes",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async () => {
    try {
      await API.post("/api/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password,
        company: form.company,
        agency: form.agency,
      });
      toast.success("Registration successful! Please login.");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex justify-center bg-gray-50 px-4 py-8">
  <div className="w-full max-w-sm border border-gray-300 px-4 py-3 ">
    <h2 className="text-2xl font-bold text-gray-900 mb-6">
      Create your <br /> PopX account
    </h2>

    {/* Full Name */}
    <label className="text-sm font-medium text-purple-600">
      Full Name<span className="text-red-500">*</span>
    </label>
    <input
      name="name"
      value={form.name}
      onChange={handleChange}
      placeholder="Enter Full Name"
      className="w-full border border-gray-300 rounded-md p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
    />

    {/* Email */}
    <label className="text-sm font-medium text-purple-600">
      Email address<span className="text-red-500">*</span>
    </label>
    <input
      name="email"
      type="email"
      value={form.email}
      onChange={handleChange}
      placeholder="Enter Email"
      className="w-full border border-gray-300 rounded-md p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
    />

    {/* Password */}
    <label className="text-sm font-medium text-purple-600">
      Password<span className="text-red-500">*</span>
    </label>
    <input
      name="password"
      type="password"
      value={form.password}
      onChange={handleChange}
      placeholder="Enter Password"
      className="w-full border border-gray-300 rounded-md p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
    />

    {/* Company */}
    <label className="text-sm font-medium text-purple-600">
      Company name
    </label>
    <input
      name="company"
      value={form.company}
      onChange={handleChange}
      placeholder="Enter Company Name"
      className="w-full border border-gray-300 rounded-md p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
    />

    {/* Agency */}
    <p className="text-sm font-medium text-gray-700 mb-2">
      Are you an Agency?<span className="text-red-500">*</span>
    </p>

    <div className="flex gap-6 mb-8">
      <label className="flex items-center gap-2 text-sm">
        <input
          type="radio"
          checked={form.agency === "yes"}
          onChange={() => setForm({ ...form, agency: "yes" })}
          className="accent-purple-600"
        />
        Yes
      </label>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="radio"
          checked={form.agency === "no"}
          onChange={() => setForm({ ...form, agency: "no" })}
          className="accent-purple-600"
        />
        No
      </label>
    </div>

    {/* Button */}
    <button
      onClick={handleRegister}
      className="w-full bg-purple-600 text-white py-3 rounded-md font-semibold hover:bg-purple-700 transition"
    >
      Create Account
    </button>
  </div>
</div>
  );
};

export default Register;
