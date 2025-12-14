"use client";

import { Battery, SignalHigh, Wifi } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        {/* Status Bar */}
        <div className="flex items-center justify-between mb-6 text-sm font-medium">
          <span>9:41</span>
          <div className="flex items-center gap-2">
            <SignalHigh size={18} />
            <Wifi size={18} />
            <Battery size={18} />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-center mb-6 mt-20">
          Verify Account
        </h1>
        <p className="text-center">Enter the code to verify your account.</p>

        {/* Email */}
        <div className="mb-4 mt-10">
          <label className="text-sm font-medium text-gray-700">
            Enter Code
          </label>
          <div className="relative mt-1">
            <input
              type="email"
              placeholder="4 Digit Code"
              className="w-full pl-2 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        <p className="text-center mt-30">
          Didn’t Receive Code?{" "}
          <span className="text-[#94A3B8]">Resend Code</span> <br />
          Resend code in 00:59
        </p>

        {/* Login Button */}
        <button className="w-full py-2 rounded-full bg-[#2B8761] text-white font-semibold hover:bg-green-700 transition mt-90">
          Verify Account
        </button>

        {/* Divider */}
      </div>
    </div>
  );
}
