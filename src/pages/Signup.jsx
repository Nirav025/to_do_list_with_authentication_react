import { createUserWithEmailAndPassword } from "firebase/auth";
import React from "react";
import { useForm } from "react-hook-form";
import { NavLink } from "react-router-dom";
import { auth } from "../../firebase";




const Signup = () => {
  
  const { register, handleSubmit, reset } = useForm();

  function regist(data) {
    createUserWithEmailAndPassword(auth, data.email, data.password)
      .then((user) => {
        alert("User registered successfully 🎉");
        reset();
        console.log(user);
      })
      .catch((err) => alert(err.message));
  }

  return (
    <>
      <div className="signup-container">
        <form
          onSubmit={handleSubmit(regist)}
          className="signup-form p-4 rounded"
        >
          <h2 className="text-center mb-4 form-title">Create Account 🔐</h2>

          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              {...register("email")}
              className="form-control custom-input"
              placeholder="Enter email"
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              {...register("password")}
              className="form-control custom-input"
              placeholder="Enter password"
              required
            />
          </div>

          <div className="d-flex justify-content-center gap-3">
            <button type="submit" className="btn custom-btn px-4">
              Register
            </button>
            <NavLink to="/signin" className="btn custom-btn-outline px-4">
              Log In
            </NavLink>
          </div>
        </form>
      </div>
    </>
  );
};

export default Signup;
