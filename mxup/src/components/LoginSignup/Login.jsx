import React from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import bgImage from "../assets/bgImg.jpg";
import logImg from "../assets/logImg.jpg";
import axios from "axios";

export const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Sending formData:", formData);
    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );

      console.log("token received:", response.data.token);

      if (response.data.message === "login successful") {
        localStorage.setItem("token", response.data.token);
        alert("Login successful");
        navigate("/chat"); // Redirect to home page after successful login
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error("Login error:", error);
      if (error.response) {
        alert(error.response.data.message); // show backend message
      } else {
        alert("Login failed. Please try again.");
      }
    }
  };

  return (
    <div className="relative h-screen">
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      <div className="absolute inset-0 bg-black bg-opacity-40 z-0" />
      <div className="relative z-10 flex h-full items-center justify-center px-4 max-w-3xl pl-3 ml-[300px]">
        <div className="bg-grey/60 backdrop-blur-md rounded-xl shadow-xl w-full max-w-5xl flex">
          <div className="w-1/2 p-10 flex flex-col justify-center">
            <h2 className="text-2xl font-bold text-white text-center">
              Welcome Back!
            </h2>
            <p className="text-sm text-white font-light mb-6 text-center">
              Sign in to access your account and connect with the world.
            </p>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                value={formData.email}
                onChange={handleChange}
                name="email"
                type="email"
                placeholder="Email"
                className="w-full py-3 px-2 rounded-3xl bg-transparent border border-white/70 text-white placeholder:text-white/50 focus:outline-none focus:border-blue/70 transition duration-300"
              />
              <input
                value={formData.password}
                onChange={handleChange}
                name="password"
                type="password"
                placeholder="Password"
                className="w-full py-3 px-2 rounded-3xl bg-transparent border border-white/70 text-white placeholder:text-white/50 focus:outline-none focus:border-blue/70 transition duration-300"
              />
              <button className="w-full py-3 px-2 rounded-3xl bg-purple-400 text-white font-semibold hover:bg-purple-500 transition duration-300">
                Sign In
              </button>
            </form>
            <p className="text-sm text-white font-light text-center mt-6">
              Don't have an account already?{" "}
              <Link to="/signup" className="text-purple-500 hover:underline">
                Sign up
              </Link>
            </p>
          </div>
          <div className="w-1/2">
            <img
              src={logImg}
              alt="friends"
              className="w-full h-full object-cover rounded-r-xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
export default Login;
