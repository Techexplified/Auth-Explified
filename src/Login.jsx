import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "./components/Logo";
import axiosInstance from "./network/axiosInstance";
import { useAuth } from "./context/AuthContext";
import { FcGoogle } from "react-icons/fc";
const initialState = {
  email: "",
  password: "",
};

export default function Login() {
  const navigate = useNavigate();
  const { auth, setAuth } = useAuth();

  const [formData, setFormData] = useState(initialState);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (auth) {
      navigate("/");
    } else {
      navigate("/");
    }
  }, [auth, navigate]);

  function handleChange(e) {
    setFormData((prev) => {
      return { ...prev, [e.target.name]: e.target.value };
    });
  }

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.post("api/new/auth/login", formData, {
        withCredentials: true,
      });
      setAuth(res?.data?.data);
      // localStorage.setItem("explified", JSON.stringify(res.data.user));
      // dispatch(loginUser(res.data.user));

      navigate("/");
    } catch (error) {
      console.error(
        "Error during login:",
        error.response?.data || error.message,
      );
      alert(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  function handleGoogleLogin() {
    window.location.href = `${import.meta.env.VITE_APP_URL}api/new/auth/google`;
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col px-4">
      <div className="p-4">
        <Logo />
      </div>
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left Section */}
        <div className="space-y-6 p-6 flex flex-col items-center justify-center">
          <div>
            <h2 className="text-4xl text-center font-bold">
              Welcome back to <span className="text-white">Explified</span> ,
            </h2>
            <p className="mt-2 text-gray-300">
              Where creative video editing meets the efficiency of AI. We
              deliver polished results and provide the intelligent tools to
              enhance your own projects.
            </p>
          </div>

          {/* Login Box */}
          <div className="border border-gray-700 rounded-md p-6 max-w-md w-full space-y-4">
            <h3 className="text-xl font-semibold text-center mb-4">Login</h3>

            <div className="space-y-3">
              <div>
                <label htmlFor="email" className="block text-sm mb-1">
                  Email Id
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded bg-gray-900 border border-gray-700 focus:outline-none"
                  disabled={loading}
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm mb-1">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  id="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded bg-gray-900 border border-gray-700 focus:outline-none"
                  disabled={loading}
                />
              </div>

              <button
                type="submit"
                onClick={handleSubmit}
                className={`w-full py-2 rounded text-white ${
                  loading
                    ? "bg-gray-600 cursor-not-allowed"
                    : "bg-[#23b5b5] hover:bg-teal-600"
                }`}
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </button>

              <button
                onClick={handleGoogleLogin}
                className="w-full flex items-center justify-center gap-3 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold py-2 transition-all shadow-sm"
              >
                {" "}
                <FcGoogle size={20} />
                <span>Continue with Google</span>
              </button>

              <p className="text-center text-sm text-gray-400">
                Create an account?{" "}
                <Link to="/signup">
                  <span className="text-[#23b5b5] cursor-pointer hover:underline">
                    SignUp
                  </span>
                </Link>
              </p>
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center justify-center">
          <img
            src="/login.png"
            alt="Login Illustration"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
