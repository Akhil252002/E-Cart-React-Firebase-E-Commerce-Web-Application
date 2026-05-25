import React, { useState } from "react";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";
import { _Auth } from "../../../../Backend/Bass";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate(); //useNavigate is used to redirect user to another page programatically.

  // useState is react hook is used to state management
  const [state, setState] = useState({
    username: "",
    email: "", 
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState({ ...state, [name]: value });
  };

  // async is because firebase operation takes time
  const handleSubmit = async (e) => {
    e.preventDefault();  // stop page refresh after submit

    if (state.password !== state.confirmPassword) {
      return toast.error("Passwords do not match ❌");
    }

    // creates account in firebase authentication
    try {
      const user = await createUserWithEmailAndPassword(
        _Auth,
        state.email,
        state.password
      );

      await updateProfile(user.user, {
        displayName: state.username,
      });

      await sendEmailVerification(user.user);

      toast.success("Account created! Verify email 📧");
      navigate("/login");

    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <section className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-xl rounded-xl p-6 w-87.5">

        <h1 className="text-2xl text-center text-blue-500 mb-5">
          Register
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <input
            type="text"
            name="username"
            placeholder="Username"
            value={state.username}
            onChange={handleChange}
            required
            className="border p-2 rounded"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={state.email}
            onChange={handleChange}
            required
            className="border p-2 rounded"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={state.password}
            onChange={handleChange}
            required
            className="border p-2 rounded"
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={state.confirmPassword}
            onChange={handleChange}
            required
            className="border p-2 rounded"
          />

          <button className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
            Register
          </button>

          <p className="text-sm text-center">
            Already have account?{" "}
            <Link to="/login" className="text-blue-500">
              Login
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default Register;