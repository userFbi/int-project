import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  // HANDLE INPUT
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // HANDLE SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      // LOGIN
      if (isLogin) {
        const res = await API.post("/users/loginUser", {
          email: form.email,
          password: form.password,
        });

        // SAVE TOKEN
        localStorage.setItem("token", res.data.token);

        // SAVE USER
        localStorage.setItem("user", JSON.stringify(res.data.user));

        alert("Login Successful");

        navigate("/dashboard");
      }

      // SIGN UP
      else {
        await API.post("/users/createUser", {
          name: form.name,
          email: form.email,
          password: form.password,
        });

        const loginRes = await API.post("/users/loginUser", {
          email: form.email,
          password: form.password,
        });

        // SAVE TOKEN
        localStorage.setItem("token", loginRes.data.token);

        // SAVE USER
        localStorage.setItem(
          "user",
          JSON.stringify(loginRes.data.user)
        );

        alert("Account Created Successfully");

        navigate("/dashboard");

      }
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white shadow-2xl rounded-3xl p-8">

        {/* HEADER */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-black">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h1>

          <p className="text-gray-500 mt-2">
            {isLogin
              ? "Login to continue"
              : "Sign up to get started"}
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

          {/* NAME */}
          {!isLogin && (
            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Name
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                placeholder="Enter Name"
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
              />
            </div>
          )}

          {/* EMAIL */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Gmail
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              placeholder="Enter Gmail"
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={form.password}
              placeholder="Enter Password"
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition duration-300"
          >
            {loading
              ? "Please wait..."
              : isLogin
                ? "Login"
                : "Sign Up"}
          </button>
        </form>

        {/* TOGGLE */}
        <div className="text-center mt-6">
          <p className="text-gray-600">
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}

            <button
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 text-black font-semibold hover:underline"
            >
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;