import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import "./AuthStyles.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // Login function
  const loginHandler = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }

    try {
      const data = { email, password };
      
      //backend url from env file
      const res = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}/users/login`,
        data
      );

      toast.success(res.data.msg || "Login Successful");

      // Store user data in localStorage
      localStorage.setItem("todoapp", JSON.stringify(res.data));

      // Redirect to dashboard
      navigate("/home");

      console.log("Login response:", res.data);
    } catch (err) {
      console.error("Login error:", err);

      if (err.response && err.response.data && err.response.data.msg) {
        toast.error(err.response.data.msg);
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  return (
    <div className="form-container">
      <Toaster position="top-right" />
      <div className="form">
        <div className="mb-3">
          <i className="fa-solid fa-circle-user"></i>
        </div>

        <div className="mb-3">
          <input
            type="email"
            className="form-control"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <input
            type="password"
            className="form-control"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="form-bottom">
          <p className="text-center">
            Not a user? Please <Link to="/register">Register</Link>
          </p>
          <button type="submit" className="login-btn" onClick={loginHandler}>
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
