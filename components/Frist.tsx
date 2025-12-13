"use client";

import { Battery, SignalHigh, Wifi } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 h-[560px] flex flex-col justify-between">
        {/* Status Bar */}
        <div className="flex items-center justify-between text-sm font-medium">
          <span>9:41</span>
          <div className="flex items-center gap-2">
            <SignalHigh size={18} />
            <Wifi size={18} />
            <Battery size={18} />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-center gap-6 mt-90">
          {/* Register */}
          <Link
            href="/register"
            className="border border-gray-800 rounded-full px-6 py-2 font-semibold hover:bg-gray-100 transition"
          >
            Register
          </Link>

          {/* Login */}
          <Link
            href="/home"
            className="bg-green-600 text-white rounded-full px-8 py-2 font-semibold hover:bg-green-700 transition"
          >
            Login
          </Link>
        </div>

        {/* Google Button */}
        <button className="w-full flex items-center justify-center gap-2 py-2 border rounded-full hover:bg-gray-50 transition">
          <Image
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            width={20}
            height={20}
          />
          <span className="font-medium">Login with Google</span>
        </button>
      </div>
    </div>
  );
}
