import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Email:", email, "Password:", password);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
      <form onSubmit={handleLogin} className="w-full max-w-sm space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900">Sign in</h2>

        <div>
          <input
            type="email"
            placeholder="Email Address *"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm focus:border-blue-600 focus:ring focus:ring-blue-200"
            required
          />
        </div>

        <div>
          <input
            type="password"
            placeholder="Password *"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm focus:border-blue-600 focus:ring focus:ring-blue-200"
            required
          />
        </div>

        <div className="flex items-center justify-between">
          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-md bg-blue-600 px-6 py-3 text-white text-sm font-semibold shadow hover:bg-blue-700 transition"
          >
            LOGIN <ArrowRight size={16} />
          </button>
          <Link to="/password-reset" className="text-sm text-gray-600 hover:underline">
            Forgot your password?
          </Link>
        </div>

        <div className="relative">
          <Link
            to="/signup"
            className="block text-center w-full rounded-md bg-black px-6 py-3 text-white font-semibold shadow-md hover:bg-gray-900 transition"
          >
            CREATE NEW ACCOUNT
          </Link>
          <span className="absolute -top-2 right-3 bg-pink-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
            Beta
          </span>
        </div>
      </form>

      <div className="mt-10 flex items-center space-x-4 text-xs text-gray-600">
        <a href="#" className="hover:underline">Terms and conditions</a>
        <span>•</span>
        <a href="#" className="hover:underline">Privacy policy</a>
      </div>
    </div>
  );
}
