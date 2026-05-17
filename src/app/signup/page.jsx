"use client"
import { authClient } from "@/lib/auth-client";

import Image from "next/image";
import { redirect } from "next/navigation";
import React from "react";

const SignUpPage = () => {
  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const userData = Object.fromEntries(formData.entries());
    console.log(userData, "uuuu");
    const { data, error } = await authClient.signUp.email({
      name: userData.name,
      email: userData.email,
      password: userData.password,
      image: userData.imgurl,
      callbackURL: "/",
    });
    if(data){
      redirect('/')
    }
    console.log(data, error);
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      {/* Main Container */}
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
        {/* Left Side: Visual/Branding */}
        <div className="hidden md:flex md:w-1/2 bg-indigo-600 p-12 flex-col justify-between text-white">
          <div>
            <h2 className="text-3xl font-bold border-l-4 border-indigo-300 pl-4">
              Join the Future.
            </h2>
            <p className="mt-4 text-indigo-100">
              Start managing your tasks and scaling your ideas with our
              AI-powered platform.
            </p>
          </div>
          <div className="text-sm text-indigo-200">© 2026 ModernStack Inc.</div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12">
          <h2 className="text-2xl font-bold text-gray-800">Create Account</h2>
          <p className="text-gray-500 mb-8 mt-2 text-sm">
            Please enter your details to get started.
          </p>

          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 mt-1 focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Image URL
              </label>
              <input
                type="text"
                name="imgurl"
                placeholder="Image URL"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 mt-1 focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                placeholder="name@company.com"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 mt-1 focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 mt-1 focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition duration-300 shadow-lg shadow-indigo-200"
            >
              Sign Up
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
              className="w-full bg-white border border-gray-200 text-gray-700 font-medium py-3 rounded-lg flex items-center justify-center space-x-2 hover:bg-gray-50 transition"
            >
              <Image
                src="https://www.svgrepo.com/show/355037/google.svg"
                width={50}
                height={50}
                className="w-5 h-5"
                alt="Google"
              />
              <span>Continue with Google</span>
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <a
              href="#"
              className="text-indigo-600 font-semibold hover:underline"
            >
              Log in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
