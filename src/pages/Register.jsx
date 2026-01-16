export default function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <form className="bg-zinc-900 p-8 rounded-2xl w-full max-w-md space-y-4">
        <h2 className="font-display text-2xl font-bold text-center">
          Create Account
        </h2>
        <input
          type="text"
          placeholder="Full Name"
          className="w-full px-4 py-3 rounded bg-black border border-white/10 focus:outline-none focus:border-orange-500"
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full px-4 py-3 rounded bg-black border border-white/10 focus:outline-none focus:border-orange-500"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full px-4 py-3 rounded bg-black border border-white/10 focus:outline-none focus:border-orange-500"
        />
        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full px-4 py-3 rounded bg-black border border-white/10 focus:outline-none focus:border-orange-500"
        />
        <button className="w-full py-3 bg-orange-500 text-black font-bold rounded hover:scale-[1.02] transition">
          Register
        </button>
        <p className="text-sm text-center opacity-60">
          Already have an account?{" "}
          <a href="/login" className="text-orange-500">
            Login
          </a>
        </p>
      </form>
    </div>
  );
}
