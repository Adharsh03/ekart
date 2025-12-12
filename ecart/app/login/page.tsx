"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";
import { saveToken } from "@/utils/auth";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const router = useRouter();
  const { setLoggedIn } = useAuth();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/login", form);
      saveToken(res.data.token);
      setLoggedIn(true);
      toast("Welcome back", {
        icon: '👋',
      })
      router.push("/home");
    } catch (err) {
      setError("Invalid Login");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      
      {/* CENTERED LOGIN BOX */}
      <div className="flex flex-1 items-center justify-center px-4">
        <div className="w-full max-w-md border rounded-xl shadow-sm p-6 bg-white">

          <h1 className="text-3xl text-center font-bold mb-6">Sign In</h1>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block font-semibold mb-1 px-1">Email</label>
              <input
                type="email"
                placeholder="Enter Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border border-gray-300 p-3 rounded focus:ring-2 focus:ring-orange-400 outline-none"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block font-semibold mb-1 px-1">Password</label>
              <input
                type="password"
                placeholder="Enter Your Password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full border border-gray-300 p-3 rounded focus:ring-2 focus:ring-orange-400 outline-none"
              />
            </div>

            {/* Error */}
            {error && (
              <p className="text-red-500 text-sm font-medium px-1">
                {error}
              </p>
            )}
  
            <p className="text-sm px-1">
              Create Your Account?{" "}
              <Link href="/signup" className="underline text-orange-500 font-semibold">
                Create
              </Link>
            </p>

            <button className="w-full bg-orange-500 py-3 rounded text-white font-bold hover:bg-orange-600 transition">
              Login
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}
