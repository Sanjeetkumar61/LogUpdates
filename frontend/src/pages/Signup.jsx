import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signupUser } from "../services/authServices.js";
import { toast } from "react-toastify";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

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
      await signupUser({
        fullName: name,
        email,
        password,
      });

      toast.success("Account created successfully");

      setName("");
      setEmail("");
      setPassword("");

      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Signup Failed");
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-surface border border-slate-200 rounded-2xl p-8 shadow-xl shadow-navy/5">
        <form onSubmit={handleSubmit} className="space-y-5">
          <h1 className="text-3xl font-extrabold tracking-tight mb-2 text-center">
            Create <span className="text-electric">Account</span>
          </h1>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="fullName"
              className="text-xs font-bold uppercase tracking-wider text-slate-muted"
            >
              Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              name="fullName"
              id="fullName"
              placeholder="Your Name"
              className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-body focus:outline-none focus:border-electric transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="email"
              className="text-xs font-bold uppercase tracking-wider text-slate-muted"
            >
              Email
            </label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              name="email"
              id="email"
              placeholder="Your Email"
              className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-body focus:outline-none focus:border-electric transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="password"
              className="text-xs font-bold uppercase tracking-wider text-slate-muted"
            >
              Password
            </label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              name="password"
              id="password"
              placeholder="Password"
              className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-body focus:outline-none focus:border-electric transition-colors"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 bg-navy hover:bg-navy-dark text-white font-semibold py-3 rounded-lg text-sm transition-colors cursor-pointer shadow-md shadow-navy/10 cursor-pointer"
          >
            Sign up
          </button>

          <p className="text-center text-sm text-slate-muted pt-4 border-t border-slate-200/60 mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-electric-hover font-semibold hover:underline"
            >
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
