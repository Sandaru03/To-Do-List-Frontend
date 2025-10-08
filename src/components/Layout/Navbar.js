import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Navbar = () => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  // Logout function
  const logoutHandler = () => {
    localStorage.removeItem("todoapp");
    toast.success("Logout Successfully");
    navigate("/login");
  };

  // Get username from local storage
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("todoapp"));
    setUsername(userData?.user?.username || "");
  }, []);

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark"
      style={{
        background: "linear-gradient(90deg, #0d6efd, #6610f2)",
        boxShadow: "0 2px 10px rgba(0, 0, 0, 0.15)",
      }}
    >
      <div className="container-fluid px-4">
        {/* Left Side: User Icon + Welcome */}
        <h4 className="navbar-brand mb-0 d-flex align-items-center text-light">
          <i className="fa-solid fa-user-tie me-2"></i>
          <span className="fw-normal">
            Welcome, <strong>{username}</strong>
          </span>
        </h4>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarTogglerDemo01"
          aria-controls="navbarTogglerDemo01"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Right Side Nav Links */}
        <div className="collapse navbar-collapse" id="navbarTogglerDemo01">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">
            <li className="nav-item mx-1">
              <Link className="nav-link text-light fw-semibold" to="/home">
                <i className="fa-solid fa-house me-1"></i> Home
              </Link>
            </li>
            <li className="nav-item mx-1">
              <Link className="nav-link text-light fw-semibold" to="/todolist">
                <i className="fa-solid fa-list-check me-1"></i> My ToDo List
              </Link>
            </li>
            <li className="nav-item mx-2">
              <button
                onClick={logoutHandler}
                className="btn btn-light btn-sm px-3 py-1 fw-semibold d-flex align-items-center gap-1"
                title="Logout"
                style={{
                  borderRadius: "20px",
                  transition: "0.3s",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = "#dc3545")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = "#f8f9fa")
                }
              >
                <i className="fa-solid fa-right-from-bracket text-danger"></i>
                <span className="text-dark">Logout</span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
