"use client";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="w-full max-w-md p-8 border border-white/10 rounded-3xl">
        <h1 className="text-3xl font-semibold text-center">Login</h1>

        <div className="mt-6 space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-4 rounded-xl bg-transparent border border-white/10"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-4 rounded-xl bg-transparent border border-white/10"
          />

          <button className="w-full bg-white text-black py-4 rounded-full font-medium">
            Login
          </button>
        </div>
      </div>
    </main>
  );
}