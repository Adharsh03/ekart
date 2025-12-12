"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { saveToken } from "@/utils/auth";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";

export default function SignupPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const {setLoggedIn} = useAuth();

  const [error, setError] = useState("");
  const router = useRouter();
  const errors: string[] = [];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/signup", form);
      saveToken(res.data.token);
      router.push("/home");
      setLoggedIn(true);
    } catch (error: any) {
      setError(error.response?.data?.error || "Signup Failed");
    }
  };

  // Password Validation
  if (form.password.length < 6) {
    errors.push("Password must be at least 6 characters");
  }

  if ((form.password.match(/[A-Z]/g) || []).length < 1) {
    errors.push("Password must include one uppercase letter");
  }

  if ((form.password.match(/[^a-z0-9]/gi) || []).length < 1) {
    errors.push("Password must include at least one symbol");
  }

  return (
    <div className="min-h-screen flex flex-col">

      {/* CENTERED SIGNUP CARD */}
      <div className="flex flex-1 items-center justify-center px-4">
        <div className="w-full max-w-md p-6 border rounded-xl shadow-sm bg-white">

          <h1 className="text-3xl font-bold text-center mb-2">
            Create Your Account
          </h1>
          <p className="text-center text-gray-500 mb-4">
            Enter your details to get started
          </p>

          {error && (
            <p className="text-red-500 text-sm font-semibold text-center mb-3">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Name */}
            <div>
              <label className="block mb-1 font-semibold px-1">Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border border-gray-300 p-3 rounded focus:ring-2 focus:ring-orange-400 outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block mb-1 font-semibold px-1">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border border-gray-300 p-3 rounded focus:ring-2 focus:ring-orange-400 outline-none"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block mb-1 font-semibold px-1">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                className="w-full border border-gray-300 p-3 rounded focus:ring-2 focus:ring-orange-400 outline-none"
              />
            </div>

            {/* Password Errors */}
            {errors.length > 0 && (
              <ul className="text-red-500 text-sm space-y-1 px-1">
                {errors.map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            )}

            {/* Login Link */}
            <p className="text-sm px-1">
              Already have an account?{" "}
              <Link href="/login" className="underline text-orange-500 font-semibold">
                Login
              </Link>
            </p>

            <button
              disabled={errors.length > 0}
              className="w-full py-3 bg-orange-500 rounded text-white font-bold hover:bg-orange-600 transition"
            >
              Create Account
            </button>
          </form>
        </div>
      </div>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
