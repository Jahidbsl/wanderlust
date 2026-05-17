"use client";

import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import { useRouter } from "next/navigation"; // Better for client-side navigation
import React, { useState } from "react";
import Link from "next/link";

const LoginPage = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const { email, password } = Object.fromEntries(formData.entries());

    const { data, error } = await authClient.signIn.email({
      email,
      password,
      callbackURL: "/",
    });

    if (data) {
      router.push("/");
    }

    if (error) {
      // You should handle errors visually here (e.g., a toast notification)
      console.error(error.message);
    }
    setLoading(false);
  };

  const handelGoogleLogin = async () => {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
        {/* Left Side: Visual/Branding (Kept consistent with Signup) */}
        <div className="hidden md:flex md:w-1/2 bg-indigo-600 p-12 flex-col justify-between text-white">
          <div>
            <h2 className="text-3xl font-bold border-l-4 border-indigo-300 pl-4">
              Welcome Back.
            </h2>
            <p className="mt-4 text-indigo-100">
              Log in to access your dashboard and continue your journey with
              ModernStack.
            </p>
          </div>
          <div className="text-sm text-indigo-200">© 2026 ModernStack Inc.</div>
        </div>

        {/* Right Side: Login Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12">
          <h2 className="text-2xl font-bold text-gray-800">Login</h2>
          <p className="text-gray-500 mb-8 mt-2 text-sm">
            Enter your credentials to access your account.
          </p>

          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                required
                placeholder="name@company.com"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 mt-1 focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
              />
            </div>

            <div>
              <div className="flex justify-between items-center">
                <label className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <a href="#" className="text-xs text-indigo-600 hover:underline">
                  Forgot password?
                </a>
              </div>
              <input
                type="password"
                name="password"
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 mt-1 focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition duration-300 shadow-lg shadow-indigo-200 disabled:opacity-70"
            >
              {loading ? "Signing in..." : "Login"}
            </button>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-gray-200"></div>
              <span className="flex-shrink mx-4 text-gray-400 text-xs uppercase">
                Or
              </span>
              <div className="flex-grow border-t border-gray-200"></div>
            </div>

            <button
              type="button"
              onClick={handelGoogleLogin}
              className="w-full bg-white border border-gray-200 text-gray-700 font-medium py-3 rounded-lg flex items-center justify-center space-x-2 hover:bg-gray-50 transition"
            >
              <Image
                src="https://www.svgrepo.com/show/355037/google.svg"
                width={20}
                height={20}
                alt="Google"
              />
              <span>Login with Google</span>
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-600">
            Don't have an account?{" "}
            <Link
              href="/signup"
              className="text-indigo-600 font-semibold hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
