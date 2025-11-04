import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { NavLink } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../firebase";
import { FaSignOutAlt } from "react-icons/fa";


const Navbar = () => {
  const [authUser, setAuthUser] = useState(null);

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      console.log(user);
      setAuthUser(user);
    });
  }, []);

  function logout() {
    signOut(auth)
      .then(() => {
        alert("Logout successful!");
        localStorage.removeItem("userId");
      })
      .catch((err) => console.log(err));
  }

  return (
    <>
      <nav className="navbar navbar-expand-lg custom-navbar sticky-top shadow-sm">
        <div className="container-fluid">
          <NavLink className="navbar-brand fw-bold text-white" to="/">
            To Do List
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
              <li className="nav-item">
                <NavLink className="nav-link" to="/">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/addTask">
                  Add Task
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/signup">
                  Sign Up
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/signin">
                  Sign In
                </NavLink>
              </li>

              {authUser && (
                <>
                  <li className="nav-item user-info text-white mx-3">
                    <span className="fw-semibold">{authUser.displayName}</span>
                    <small className="d-block opacity-75">{authUser.email}</small>
                  </li>
                  <li className="nav-item logout-icon">
                    <FaSignOutAlt
                      title="Logout"
                      onClick={logout}
                      className="logout-btn"
                    />
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
