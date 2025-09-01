import { useState } from "react";
import { Link } from "react-router-dom";

export default function PasswordReset() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Password reset requested for:", email);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
        <div className="w-full max-w-sm space-y-6 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
          
          <h2 className="text-2xl font-semibold text-gray-900">Recovery Email Sent!</h2>
          
          <p className="text-gray-600">
            Please check your email for next steps to reset your password.
          </p>
          
          <div className="space-y-4 pt-4">
            <a href="/support" className="block text-gray-600 hover:underline">
              CONTACT SUPPORT
            </a>
            
            <Link
              to="/login"
              className="block w-full rounded-md bg-blue-600 px-6 py-3 text-white font-semibold shadow hover:bg-blue-700 transition"
            >
              BACK TO LOGIN
            </Link>
          </div>
        </div>

        <div className="mt-10 flex items-center space-x-4 text-xs text-gray-600">
          <a href="#" className="hover:underline">Terms and conditions</a>
          <span>•</span>
          <a href="#" className="hover:underline">Privacy policy</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900">Reset your password</h2>
        
        <p className="text-gray-600">
          Type in your registered email address to reset password
        </p>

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

        <div className="space-y-3">
          <button
            type="submit"
            className="w-full rounded-md bg-blue-600 px-6 py-3 text-white font-semibold shadow hover:bg-blue-700 transition"
          >
            RESET PASSWORD
          </button>

          <Link
            to="/login"
            className="block text-center w-full rounded-md bg-black px-6 py-3 text-white font-semibold shadow-md hover:bg-gray-900 transition"
          >
            BACK TO LOGIN
          </Link>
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
