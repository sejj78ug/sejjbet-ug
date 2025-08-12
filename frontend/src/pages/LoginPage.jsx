import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { detectPaymentMethod } from "../utils/paymentMethod";
import Footer from "../components/Footer/Footer";

export default function LoginPage() {
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const validPrefixes = [
    // MTN
    "0770", "0771", "0772", "0773", "0774", "0775", "0776", "0777", "0778", "0779",
    "0780", "0781", "0782", "0783", "0784", "0785", "0786", "0787", "0788", "0789",
    // Airtel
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

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const mobileError = validateMobile(mobile);
    if (mobileError) {
      setError(mobileError);
      return;
    }

    if (!password) {
      setError("Password is required");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, password })
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }

      setSuccess(data.message);
      console.log("Login response user:", data.user);

      const user = {
        user_id: Number(data.user?.user_id || data.user?.id) || null,
        first_name: data.user?.first_name?.trim() || "",
        last_name: data.user?.last_name?.trim() || "",
        mobile: data.user?.mobile?.trim() || "",
        district: data.user?.district?.trim() || "",
        payment_method: detectPaymentMethod(data.user?.mobile?.trim())
      };

      if (!user.user_id) {
        console.error("User ID missing after login:", user);
        setError("Login succeeded but user ID is missing. Please contact support.");
        return;
      }

      localStorage.setItem("sejjUser", JSON.stringify(user));
      console.log("Stored user:", user);
      navigate("/clientspage");
    } catch (err) {
      console.error("Login error:", err);
      setError("Network error");
    }
  };

  return (
    // Use flex-col with min-h-screen and justify-between to position footer at bottom
    <section className="bg-white text-gray-800 min-h-screen flex flex-col justify-between px-4 relative">
      {/* Back button fixed top-left on viewport */}
      <button
        onClick={() => navigate("/")}
        className="fixed top-4 left-4 bg-green-500 text-white px-4 py-1 rounded text-sm hover:bg-green-600 z-50"
      >
        Back
      </button>

      {/* Content wrapper with padding top so content isn't overlapped by fixed button */}
      <div className="w-full max-w-md mx-auto pt-16">
        <form className="space-y-6" onSubmit={handleLogin}>
          <h2 className="text-2xl font-semibold text-center text-gray-700">
            Login to Your Account
          </h2>

          {/* Mobile */}
          <div>
            <label className="text-sm text-gray-600">Mobile Number</label>
            <div className="flex items-center bg-gray-100 rounded border border-gray-300 px-3 py-2">
              <input
                type="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="flex-1 bg-transparent outline-none text-gray-800 placeholder-gray-400 text-sm"
                placeholder="e.g. 0771234567"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-gray-600">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-100 rounded border border-gray-300 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 outline-none"
              placeholder="Enter your password"
              required
            />
          </div>

          {/* Feedback */}
          {error && <p className="text-red-500 text-sm">{error}</p>}
          {success && <p className="text-green-600 text-sm">{success}</p>}

          {/* Submit */}
          <button className="w-full bg-pawaGreen text-white py-2 rounded hover:bg-green-600 text-sm font-medium">
            LOGIN
          </button>
        </form>

        {/* Don't have account */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Don't have an account?{" "}
          <Link to="/join" className="text-pawaGreen hover:underline font-medium">
            Register
          </Link>
        </p>
      </div>

      {/* Sticky footer at bottom */}
      <div className="sticky bottom-0 left-0 w-full z-40">
        <Footer />
      </div>
    </section>
  );
}
