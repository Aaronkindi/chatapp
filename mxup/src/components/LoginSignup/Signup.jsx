import React from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import bgImage from "../assets/bgImg.jpg";
import logImg from "../assets/logImg.jpg";
import axios from "axios";

export const Signup = () => {
  const navigate = useNavigate();
  const [formData, setformData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setformData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password != formData.confirmPassword) {
      return alert("password do not match");
    }

    try {
      await axios.post("http://localhost:5000/api/auth/signup", formData);
      alert("You have been registered");
      navigate("/login"); //redirect to login page
    } catch (error) {
      console.error("signup error", error);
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
              Welcome!
            </h2>
            <p className="text-sm text-white font-light mb-6 text-center">
              Sign up to mxup and connect with the world.
            </p>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                onChange={handleChange}
                name="name"
                type="text"
                placeholder="name"
                className="w-full py-3 px-2 rounded-3xl bg-transparent border border-white/70 text-white placeholder:text-white/50 focus:outline-none focus:border-blue/70 transition duration-300"
              />
              <input
                onChange={handleChange}
                name="email"
                type="email"
                placeholder="Email"
                className="w-full py-3 px-2 rounded-3xl bg-transparent border border-white/70 text-white placeholder:text-white/50 focus:outline-none focus:border-blue/70 transition duration-300"
              />
              <input
                onChange={handleChange}
                name="password"
                type="password"
                placeholder="Password"
                className="w-full py-3 px-2 rounded-3xl bg-transparent border border-white/70 text-white placeholder:text-white/50 focus:outline-none focus:border-blue/70 transition duration-300"
              />
              <input
                onChange={handleChange}
                name="confirmPassword"
                type="password"
                placeholder="confirm password"
                className="w-full py-3 px-2 rounded-3xl bg-transparent border border-white/70 text-white placeholder:text-white/50 focus:outline-none focus:border-blue/70 transition duration-300"
              />
              <button className="w-full py-3 px-2 rounded-3xl bg-purple-400 text-white font-semibold hover:bg-purple-500 transition duration-300">
                Sign Up
              </button>
            </form>
            <p className="text-sm text-white font-light text-center mt-6">
              have an account already?{" "}
              <Link to="/login" className="text-purple-500 hover:underline">
                Sign in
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
export default Signup;
