import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.add("overflow-hidden");
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login({ email, password });
      toast.success("Welcome back!");
      navigate("/");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.error || "Invalid email or password.");
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-white px-4">
      <div className="max-w-md w-full space-y-8 p-8 border border-slate-200 rounded-2xl shadow-sm">
        <div>
          <h2 className="text-center text-3xl font-black text-navy tracking-tight">
            Welcome <span className="text-electric">Back</span>
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-navy block mb-2">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-electric transition-colors text-sm"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-navy block mb-2">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-electric transition-colors text-sm"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="w-full bg-navy hover:bg-navy-dark text-white font-semibold py-3 px-4 rounded-xl text-sm transition-colors shadow-sm cursor-pointer"
            >
              Sign In
            </button>
          </div>
        </form>
        <p className="text-center text-sm text-slate-muted">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-electric font-semibold hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
