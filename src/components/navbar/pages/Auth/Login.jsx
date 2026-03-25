import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import toast from "react-hot-toast";
import { _Auth } from "../../../../Backend/Bass";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [state, setState] = useState({
    email: "",   // ✅ FIXED
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState({ ...state, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const userCredential = await signInWithEmailAndPassword(
        _Auth,
        state.email,
        state.password
      );

      // ✅ Check email verification
      if (!userCredential.user.emailVerified) {
        toast.error("Verify your email first 📧");
        return;
      }

      toast.success("Login successful ✅");
      navigate("/home");

    } catch (err) {
      if (err.code === "auth/user-not-found") {
        toast.error("User not found ❌");
      } else if (err.code === "auth/wrong-password") {
        toast.error("Wrong password ❌");
      } else if (err.code === "auth/invalid-email") {
        toast.error("Invalid email ❌");
      } else {
        toast.error("Login failed ❌");
      }
    }
  };

  return (
    <section className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-xl rounded-xl p-6 w-[350px]">

        <h1 className="text-2xl font-bold text-center text-blue-500 mb-5">
          Login
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          {/* Email */}
          <input
            type="email"
            name="email"
            value={state.email}
            onChange={handleChange}
            placeholder="Enter Email"
            required
            className="border p-2 rounded"
          />

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={state.password}
              onChange={handleChange}
              placeholder="Enter Password"
              required
              className="border p-2 rounded w-full"
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-2 cursor-pointer"
            >
              {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
            </span>
          </div>

          <button className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
            Login
          </button>

          <p className="text-sm text-center">
            Don’t have account?{" "}
            <Link to="/register" className="text-blue-500">
              Register
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default Login;