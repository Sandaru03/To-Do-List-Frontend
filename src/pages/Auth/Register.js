import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import "./AuthStyles.css";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // Register function
  const registerHandler = async (e) => {
    e.preventDefault();

    if (!username || !email || !password) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      const data = { username, email, password };

      // backend URL from env
      const res = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}/users/register`,
        data
      );

      toast.success(res.data.msg || "Registration Successful");
      console.log("Register response:", res.data);

      // Redirect to login page after register
      navigate("/login");
    } catch (err) {
      console.error("Register error:", err);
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
            type="text"
            className="form-control"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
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
            Already a user? Please <Link to="/login">Login</Link>
          </p>
          <button type="submit" className="login-btn" onClick={registerHandler}>
            Register
          </button>
        </div>
      </div>
    </div>
  );
};

export default Register;
