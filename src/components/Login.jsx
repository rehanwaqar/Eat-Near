import React from "react";

function Login({ setUser }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-green-950">
      <div
        className="bg-white/10 backdrop-blur-xl border border-white/20 
                      w-[400px] rounded-2xl shadow-2xl p-8 text-white"
      >
        {/* Logo */}

        <h1 className="text-4xl font-bold text-center mb-2">
          Eat <span className="text-green-400">Near</span>
        </h1>

        <p className="text-center text-gray-300 mb-8">
          Discover the best restaurants around you
        </p>

        <label className="text-sm font-semibold">Email</label>

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full mt-2 mb-4 p-3 rounded-lg 
          bg-white/10 border border-white/20 
          text-white placeholder-gray-400
          outline-none focus:ring-2 focus:ring-green-400"
        />

        <label className="text-sm font-semibold">Password</label>

        <input
          type="password"
          placeholder="Enter your password"
          className="w-full mt-2 mb-6 p-3 rounded-lg 
          bg-white/10 border border-white/20 
          text-white placeholder-gray-400
          outline-none focus:ring-2 focus:ring-green-400"
        />

        <button
          onClick={() => setUser(true)}
          className="w-full bg-green-500 hover:bg-green-600 
          text-black font-bold p-3 rounded-lg transition"
        >
          Login
        </button>

        <div className="flex items-center gap-3 my-6">
          <div className="h-px bg-gray-600 flex-1"></div>

          <span className="text-gray-400">OR</span>

          <div className="h-px bg-gray-600 flex-1"></div>
        </div>

        <button
          className="w-full border border-white/20 
          p-3 rounded-lg hover:bg-white/10 transition"
        >
          Continue with Google
        </button>

        <p className="text-center mt-6 text-gray-400">
          Don't have an account?
          <span className="text-green-400 font-semibold ml-1 cursor-pointer">
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;
