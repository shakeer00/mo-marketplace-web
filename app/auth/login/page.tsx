"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const emailRef = useRef<HTMLInputElement | null>(null);
  const passwordRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    emailRef.current?.focus();
  }, []);

  function validateEmail(value: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};
    if (!email) nextErrors.email = "Please enter your email.";
    else if (!validateEmail(email)) nextErrors.email = "Please enter a valid email address.";
    if (!password) nextErrors.password = "Please enter your password.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("error");
      setMessage("Please fix the errors below.");
      if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.password) passwordRef.current?.focus();
      return;
    }

    setErrors({});

    if (email === "john@example.com" && password === "password1234") {
      setMessage("Login successful!");
      setStatus("success");
    } else {
      setMessage("Invalid email or password.");
      setStatus("error");
    }
  }

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-7xl mx-auto py-24">
        <div className="max-w-md w-full bg-white rounded-2xl p-12 mx-auto shadow-2xl border border-gray-200">

          <p className="text-sm text-gray-500 text-center">Please enter your details</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight text-center">Welcome back</h1>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                ref={emailRef}
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={errors.email ? "true" : "false"}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={`mt-3 block w-full h-12 px-4 border rounded-lg placeholder-gray-400 bg-white text-gray-900 transition-shadow duration-150 focus:outline-none ${errors.email ? 'border-red-300 focus:ring-4 focus:ring-red-100 focus:border-red-300' : 'border-gray-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-400'}`}
                placeholder="Email address"
                required
              />
              {errors.email && (
                <p id="email-error" className="mt-1 text-sm text-red-600" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                ref={passwordRef}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={errors.password ? "true" : "false"}
                aria-describedby={errors.password ? "password-error" : undefined}
                className={`mt-3 block w-full h-12 px-4 border rounded-lg placeholder-gray-400 bg-white text-gray-900 transition-shadow duration-150 focus:outline-none ${errors.password ? 'border-red-300 focus:ring-4 focus:ring-red-100 focus:border-red-300' : 'border-gray-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-400'}`}
                placeholder="Password"
                required
              />
              {errors.password && (
                <p id="password-error" className="mt-1 text-sm text-red-600" role="alert">
                  {errors.password}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center text-sm text-gray-700">
                <input type="checkbox" className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500" aria-label="Remember for 30 days" />
                <span className="ml-3">Remember for 30 days</span>
              </label>

              <div className="text-sm">
                <Link href="/auth/forgot" className="text-indigo-600 hover:underline">Forgot password</Link>
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-xl text-lg font-semibold shadow-lg hover:from-blue-700 hover:to-indigo-800 transform hover:-translate-y-0.5 transition-all duration-150 focus:outline-none focus:ring-4 focus:ring-blue-200 focus:ring-offset-2"
              >
                Sign in
              </button>
            </div>

            {/* Google SSO removed for a simpler UI */}

            {message && (
              <p role={status === "error" ? "alert" : "status"} aria-live={status === "error" ? "assertive" : "polite"} className={`text-center text-sm ${status === "error" ? "text-red-600" : "text-green-600"}`}>
                {message}
              </p>
            )}

            <div className="text-center">
              <p className="text-sm text-gray-600">Don't have an account? <Link href="/register" className="text-indigo-600 hover:underline">Sign up</Link></p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
