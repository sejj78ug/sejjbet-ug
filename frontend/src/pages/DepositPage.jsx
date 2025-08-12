import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { detectPaymentMethod } from "../utils/paymentMethod";
import Footer from "../components/Footer/Footer"; // ✅ Import Footer

export default function DepositPage() {
  const navigate = useNavigate();
  const stored = localStorage.getItem("sejjUser");
  const rawUser = stored ? JSON.parse(stored) : null;
  const userId = Number(rawUser?.user_id || rawUser?.id) || null;

  const [user, setUser] = useState(() => {
    if (!rawUser) return null;
    const patched = {
      ...rawUser,
      payment_method: detectPaymentMethod(rawUser.mobile?.trim())
    };
    localStorage.setItem("sejjUser", JSON.stringify(patched));
    return patched;
  });

  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    const value = parseFloat(amount);
    if (!isNaN(value)) {
      if (value < 500 && value > 0) {
        setError("Deposit amount must be UGX 500 or more.");
      } else {
        setError("");
      }
    }
  }, [amount]);

  useEffect(() => {
    if (message || error) {
      const timer = setTimeout(() => {
        setMessage("");
        setError("");
      }, 60000);
      return () => clearTimeout(timer);
    }
  }, [message, error]);

  if (!user || !userId) {
    console.warn("🔒 No valid user found in localStorage. Redirecting to login.");
    navigate("/loginpage");
    return null;
  }

  const generateTID = () => {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(1000 + Math.random() * 9000);
    return `DP${userId}${timestamp}${random}`;
  };

  const formatTimestamp = () => {
    const now = new Date();
    return now.toLocaleString("en-UG", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: "Africa/Kampala",
    });
  };

  const handleDeposit = async () => {
    const value = parseFloat(amount);
    if (isNaN(value) || value < 500) {
      setError("Deposit amount must be UGX 500 or more.");
      return;
    }

    const tid = generateTID();
    const timestamp = formatTimestamp();

    setLoading(true);
    setMessage("");
    setError("");

    await new Promise((resolve) => setTimeout(resolve, 4000));

    try {
      const res = await fetch(`http://localhost:3000/api/users/${userId}/deposit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: value }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Deposit failed");
      } else {
        const updatedUser = {
          ...user,
          account_balance: data.balance
        };
        setUser(updatedUser);
        localStorage.setItem("sejjUser", JSON.stringify(updatedUser));
        setAmount("");

        const successMsg = `You have deposited UGX ${value.toLocaleString()} to Sejjpawaug on ${timestamp}.\n` +
          `Transaction ID: ${tid}.\n` +
          `New balance: UGX ${data.balance.toLocaleString("en-UG")}.\n` +
          `Thank you for using ${updatedUser.payment_method}.`;

        setMessage(successMsg);

        console.log("Deposit Successful");
        console.log("DepositPage.jsx 🔐 User Info:", updatedUser);
        console.log("🧾 Transaction Details:");
        console.log(`   • Transaction ID: ${tid}`);
        console.log(`   • Amount Deposited: UGX ${value.toLocaleString()}`);
        console.log(`   • New Balance: UGX ${data.balance.toLocaleString("en-UG")}`);
        console.log(`   • Date/Time: ${timestamp}`);
        console.log(`   • Payment Method: ${updatedUser.payment_method}`);
        console.log(`   • Mobile Number: ${updatedUser.mobile}`);
      }
    } catch (err) {
      console.error("💥 Server error during deposit:", err);
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  const onConfirmClick = () => {
    setShowConfirm(false);
    handleDeposit();
  };

  const isValidAmount = !isNaN(parseFloat(amount)) && parseFloat(amount) >= 500;

  return (
    <section className="min-h-screen bg-white text-gray-800 flex flex-col relative">
      <div className="px-4 py-6 max-w-md mx-auto w-full flex-grow">
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 bg-green-500 text-white px-4 py-1 rounded text-sm hover:bg-green-600"
        >
          Back
        </button>

        <h2 className="text-xl font-bold mb-6 text-center">Deposit Funds</h2>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1">Amount (UGX)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="e.g. 5000"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Phone Number</label>
            <input
              type="text"
              value={user.mobile}
              disabled
              className="w-full border border-gray-300 rounded px-3 py-2 bg-gray-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Payment Method</label>
            <input
              type="text"
              value={user.payment_method}
              disabled
              className="w-full border border-gray-300 rounded px-3 py-2 bg-gray-100"
            />
          </div>

          <button
            onClick={() => setShowConfirm(true)}
            disabled={loading || !isValidAmount}
            className={`w-full py-2 rounded ${
              loading || !isValidAmount
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-pawaGreen text-white hover:bg-green-600"
            }`}
          >
            {loading ? "Processing..." : "Deposit"}
          </button>

          {error && (
            <pre className="text-sm text-center text-red-600 whitespace-pre-wrap mt-4">{error}</pre>
          )}

          {message && !error && (
            <pre className="text-sm text-center text-gray-700 whitespace-pre-wrap mt-4">{message}</pre>
          )}

          {showConfirm && (
            <div className="mt-6 p-4 border border-green-300 bg-green-50 rounded-md text-center">
              <h3 className="text-lg font-semibold mb-3 text-green-800">Confirm Deposit</h3>
              <p className="mb-4 text-sm">
                Are you sure you want to deposit{" "}
                <strong>UGX {parseFloat(amount).toLocaleString()}</strong> to your account?
              </p>
              <div className="flex justify-center gap-4">
                <button
                  onClick={() => setShowConfirm(false)}
                  className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  onClick={onConfirmClick}
                  className="px-4 py-2 bg-pawaGreen text-white rounded hover:bg-green-600"
                >
                  Confirm
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sticky Footer */}
      <footer className="sticky bottom-0 w-full bg-black text-white z-50">
        <Footer />
      </footer>
    </section>
  );
}