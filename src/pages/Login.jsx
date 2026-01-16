import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // TEMP fake login (replace with API later)
    localStorage.setItem(
      "user",
      JSON.stringify({
        name: email.split("@")[0],
        email,
      })
    );

    navigate("/account");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <form
        onSubmit={handleSubmit}
        className="bg-neutral-900 p-8 rounded-2xl w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6">Welcome Back 👋</h2>

        <input
          className="w-full p-3 rounded-lg mb-4 bg-black border"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          className="w-full p-3 rounded-lg mb-6 bg-black border"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="w-full bg-indigo-500 py-3 rounded-lg font-bold">Sign In</button>
      </form>
    </div>
  );
}
