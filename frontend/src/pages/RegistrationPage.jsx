import { useState } from "react";
import { ugandanDistricts, africanCountries } from "../data/locationData.jsx";
import { Link, useNavigate } from "react-router-dom";
import { detectPaymentMethod } from "../utils/paymentMethod";
import Footer from "../components/Footer/Footer";

export default function RegistrationPage() {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    mobile: "",
    password: "",
    district: "",
    country: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const validPrefixes = [
    "0770", "0771", "0772", "0773", "0774", "0775", "0776", "0777", "0778", "0779",
    "0780", "0781", "0782", "0783", "0784", "0785", "0786", "0787", "0788", "0789",
    "0701", "0702", "0704", "0705", "0706", "0707", "0708", "0709",
    "0750", "0751", "0752", "0753", "0754", "0755", "0756", "0757", "0758", "0759"
  ];

  function validateMobile(mobile) {
    const isValidFormat = /^07\d{8}$/.test(mobile);
    const prefix = mobile.slice(0, 4);
    const isSupported = validPrefixes.includes(prefix);

    if (!isValidFormat) return "Mobile must be 10 digits starting with 07";
    if (!isSupported) return "Unsupported network prefix";
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const mobileError = validateMobile(form.mobile);
    if (mobileError) {
      setError(mobileError);
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Registration failed");
        return;
      }

      setSuccess(data.message);
      console.log("Raw backend user response:", data.user);

      const user = {
        user_id: Number(data.user?.user_id || data.user?.id) || null,
        first_name: data.user?.first_name?.trim() || "",
        last_name: data.user?.last_name?.trim() || "",
        mobile: data.user?.mobile?.trim() || "",
        district: data.user?.district?.trim() || "",
        payment_method: detectPaymentMethod(data.user?.mobile?.trim())
      };

      if (!user.user_id) {
        console.error("User ID missing after registration:", user);
        setError("Registration succeeded but user ID is missing. Please contact support.");
        return;
      }

      localStorage.setItem("sejjUser", JSON.stringify(user));
      navigate("/loginpage");
    } catch (err) {
      console.error("Registration error:", err);
      setError("Network error");
    }
  }

  return (
    <section className="bg-white text-gray-800 min-h-screen flex flex-col">
      {/* Form Container */}
      <div className="flex-grow overflow-y-auto px-4 py-6">
        <div className="w-full max-w-3xl mx-auto relative">
          <button
            onClick={() => navigate("/")}
            className="absolute top-0 left-0 bg-green-500 text-white px-4 py-1 rounded text-sm hover:bg-green-600"
          >
            Back
          </button>

          <form className="space-y-6 mt-12" onSubmit={handleSubmit}>
            <h2 className="text-2xl font-semibold text-center text-gray-700">
              Create Your Account
            </h2>

            {/* Grid Layout for Inputs */}
            <div className="grid grid-cols-2 gap-4">
              {/* First Name */}
              <div>
                <label className="text-sm text-gray-600">First Name</label>
                <input
                  type="text"
                  value={form.first_name}
                  onChange={(e) => setForm({ ...form, first_name: e.target.value })}
                  className="w-full bg-gray-100 rounded border border-gray-300 px-3 py-2 text-sm text-gray-800 outline-none"
                  required
                />
              </div>

              {/* Last Name */}
              <div>
                <label className="text-sm text-gray-600">Last Name</label>
                <input
                  type="text"
                  value={form.last_name}
                  onChange={(e) => setForm({ ...form, last_name: e.target.value })}
                  className="w-full bg-gray-100 rounded border border-gray-300 px-3 py-2 text-sm text-gray-800 outline-none"
                  required
                />
              </div>

              {/* Mobile */}
              <div>
                <label className="text-sm text-gray-600">Mobile Number</label>
                <input
                  type="tel"
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  className="w-full bg-gray-100 rounded border border-gray-300 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 outline-none"
                  placeholder="e.g. 0771234567"
                  required
                />
              </div>

              {/* Password */}
              <div>
                <label className="text-sm text-gray-600">Password</label>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full bg-gray-100 rounded border border-gray-300 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 outline-none"
                  placeholder="At least 6 characters"
                  required
                />
              </div>

              {/* District */}
              <div>
                <label className="text-sm text-gray-600">District</label>
                <select
                  value={form.district}
                  onChange={(e) => setForm({ ...form, district: e.target.value })}
                  className="w-full bg-gray-100 rounded border border-gray-300 px-3 py-2 text-sm text-gray-800"
                  required
                >
                  <option value="">Select District</option>
                  {ugandanDistricts.map((district) => (
                    <option key={district}>{district}</option>
                  ))}
                </select>
              </div>

              {/* Country */}
              <div>
                <label className="text-sm text-gray-600">Country</label>
                <select
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  className="w-full bg-gray-100 rounded border border-gray-300 px-3 py-2 text-sm text-gray-800"
                  required
                >
                  <option value="">Select Country</option>
                  {africanCountries.map((country) => (
                    <option key={country}>{country}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Feedback */}
            {error && <p className="text-red-500 text-sm">{error}</p>}
            {success && <p className="text-green-600 text-sm">{success}</p>}

            {/* Submit */}
            <button className="w-full bg-pawaGreen text-white py-2 rounded hover:bg-green-600 text-sm font-medium">
              REGISTER
            </button>
          </form>

          {/* Already have an account */}
          <p className="text-center text-sm text-gray-600 mt-6">
            Already have an account?{" "}
            <Link to="/loginpage" className="text-pawaGreen hover:underline font-medium">
              Login
            </Link>
          </p>
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="sticky bottom-0 z-10 bg-white border-t border-gray-300">
        <Footer />
      </div>
    </section>
  );
}