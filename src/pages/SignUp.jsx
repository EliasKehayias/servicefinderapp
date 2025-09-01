import { useState } from "react";
import { Link } from "react-router-dom";

export default function SignUp() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    country: "",
    phone: "",
    timezone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          Sign up to <span className="font-bold">serviceFinder</span>
        </h2>

        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            name="firstName"
            placeholder="First name"
            value={formData.firstName}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm focus:border-blue-600 focus:ring focus:ring-blue-200"
            required
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last name"
            value={formData.lastName}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm focus:border-blue-600 focus:ring focus:ring-blue-200"
            required
          />
        </div>

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm focus:border-blue-600 focus:ring focus:ring-blue-200"
          required
        />

        <input
          type="text"
          name="company"
          placeholder="Company name"
          value={formData.company}
          onChange={handleChange}
          className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm focus:border-blue-600 focus:ring focus:ring-blue-200"
        />

        <div className="grid grid-cols-2 gap-4">
          <select
            name="country"
            value={formData.country}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm focus:border-blue-600 focus:ring focus:ring-blue-200"
          >
            <option value="">Select country</option>
            <option value="US">United States</option>
            <option value="ZA">South Africa</option>
            <option value="UK">United Kingdom</option>
          </select>
          <input
            type="tel"
            name="phone"
            placeholder="Phone #"
            value={formData.phone}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm focus:border-blue-600 focus:ring focus:ring-blue-200"
          />
        </div>

        <select
          name="timezone"
          value={formData.timezone}
          onChange={handleChange}
          className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm focus:border-blue-600 focus:ring focus:ring-blue-200"
        >
          <option value="">Select timezone</option>
          <option value="GMT+2">GMT+2</option>
          <option value="GMT+3">GMT+3</option>
          <option value="GMT-5">GMT-5</option>
        </select>

        <div className="space-y-3">
          <button
            type="submit"
            className="w-full rounded-md bg-blue-600 px-6 py-3 text-white font-semibold shadow hover:bg-blue-700 transition"
          >
            SIGN UP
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
