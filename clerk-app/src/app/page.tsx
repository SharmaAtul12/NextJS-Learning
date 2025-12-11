"use client";

import { useUser, UserButton, SignInButton } from "@clerk/nextjs";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
  const { user, isLoaded, isSignedIn } = useUser();
  const [greeting, setGreeting] = useState("Hello");

  // Determine greeting based on time of day
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  // 1. Loading State (Skeleton UI)
  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center space-y-4 animate-pulse">
          <div className="h-16 w-16 bg-gray-300 rounded-full"></div>
          <div className="h-6 w-48 bg-gray-300 rounded"></div>
          <div className="h-4 w-32 bg-gray-300 rounded"></div>
        </div>
      </div>
    );
  }

  // 2. Guest State (Not Signed In)
  if (!isSignedIn) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500 text-white">
        <div className="text-center space-y-6 p-10 bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20">
          <h1 className="text-5xl font-extrabold tracking-tight">
            Welcome to NextApp
          </h1>
          <p className="text-lg text-indigo-100">
            The most amazing dashboard you've ever seen.
          </p>
          <div className="pt-4">
            <SignInButton mode="modal">
              <button className="px-8 py-3 bg-white text-indigo-600 font-bold rounded-full shadow-lg hover:bg-gray-100 hover:scale-105 transition transform duration-200">
                Get Started
              </button>
            </SignInButton>
          </div>
        </div>
      </div>
    );
  }

  // 3. Authenticated State (The Dashboard)
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* --- Navbar --- */}
      <nav className="flex justify-between items-center px-8 py-5 bg-white shadow-sm sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
            N
          </div>
          <span className="font-bold text-xl tracking-tight text-indigo-900">
            NextApp
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-gray-500 hidden sm:block">
            {user.primaryEmailAddress?.emailAddress?.replace(
                  /^(.{2})(.*)(@.*)$/,
                  "$1****$3"
                )}
          </span>
          <UserButton afterSignOutUrl="/" />
        </div>
      </nav>

      {/* --- Main Content --- */}
      <main className="max-w-6xl mx-auto p-6 lg:p-12 space-y-10">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">
              {greeting},{" "}
              <span className="text-indigo-600">{user.firstName}</span>!
            </h1>
            <p className="text-gray-500 mt-2">
              Here's what's happening with your account today.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="px-5 py-2.5 bg-white border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition shadow-sm">
              View Settings
            </button>
            <button className="px-5 py-2.5 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition shadow-lg shadow-indigo-200">
              Create New
            </button>
          </div>
        </header>

        {/* Info Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Identity */}
          <div className="col-span-1 md:col-span-2 bg-white rounded-3xl p-8 shadow-xl shadow-gray-100 border border-gray-100 flex flex-col sm:flex-row items-center sm:items-start gap-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>

            <div className="relative">
              <div className="p-1 bg-linear-to-tr from-indigo-500 to-pink-500 rounded-full">
                <Image
                  src={user.imageUrl}
                  alt="Profile"
                  width={100}
                  height={100}
                  className="rounded-full border-4 border-white"
                />
              </div>
              <div className="absolute bottom-1 right-1 bg-green-500 w-4 h-4 border-2 border-white rounded-full"></div>
            </div>

            <div className="flex-1 text-center sm:text-left z-10">
              <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                <h2 className="text-2xl font-bold text-gray-800">
                  {user.fullName}
                </h2>
                {/* Badge if email is verified */}
                {user.primaryEmailAddress?.verification.status ===
                  "verified" && (
                  <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium">
                    Verified
                  </span>
                )}
              </div>
              <p className="text-gray-500 font-medium mb-4">
                {user.primaryEmailAddress?.emailAddress?.replace(
                  /^(.{2})(.*)(@.*)$/,
                  "$1****$3"
                )}
              </p>

              <div className="flex flex-wrap justify-center sm:justify-start gap-3">
                <div className="px-3 py-1 bg-gray-50 rounded-lg border border-gray-200 text-xs text-gray-500 font-mono">
                  ID: {user.id.slice(0, 12)}...
                </div>
                <div className="px-3 py-1 bg-gray-50 rounded-lg border border-gray-200 text-xs text-gray-500">
                  Last sign-in:{" "}
                  {user.lastSignInAt
                    ? new Date(user.lastSignInAt).toLocaleDateString()
                    : "First time"}
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Quick Stats (Mock Data) */}
          <div className="bg-linear-to-br from-indigo-600 to-purple-700 rounded-3xl p-8 text-white shadow-xl shadow-indigo-200 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <svg
                width="100"
                height="100"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z" />
              </svg>
            </div>
            <div>
              <p className="text-indigo-200 font-medium text-sm uppercase tracking-wider">
                Current Plan
              </p>
              <h3 className="text-3xl font-bold mt-1">Pro Member</h3>
            </div>
            <div className="mt-8">
              <div className="flex justify-between text-sm mb-2 text-indigo-100">
                <span>Usage</span>
                <span>78%</span>
              </div>
              <div className="w-full bg-indigo-900/30 rounded-full h-2">
                <div className="bg-white w-[78%] h-2 rounded-full"></div>
              </div>
              <p className="text-xs text-indigo-200 mt-4">
                Renewing on Dec 24, 2025
              </p>
            </div>
          </div>
        </div>

        {/* Section: Recent Activity */}
        <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-800">
              Security & Activity
            </h3>
            <Link
              href="#"
              className="text-indigo-600 text-sm font-semibold hover:underline"
            >
              View Full Log
            </Link>
          </div>

          <div className="space-y-4">
            {/* Item 1 */}
            <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-2xl transition group cursor-pointer border border-transparent hover:border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-800">
                    Successful Login
                  </p>
                  <p className="text-sm text-gray-500">
                    Via {user.externalAccounts[0]?.provider || "Email/Password"}
                  </p>
                </div>
              </div>
              <span className="text-sm text-gray-400 font-mono">Just now</span>
            </div>

            {/* Item 2 */}
            <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-2xl transition group cursor-pointer border border-transparent hover:border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    ></path>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    ></path>
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Profile Updated</p>
                  <p className="text-sm text-gray-500">
                    User metadata refreshed
                  </p>
                </div>
              </div>
              <span className="text-sm text-gray-400 font-mono">
                2 mins ago
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
