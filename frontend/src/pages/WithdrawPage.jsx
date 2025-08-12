import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { detectPaymentMethod } from "../utils/paymentMethod";
import Footer from "../components/Footer/Footer"; // ✅ Added Footer import

export default function WithdrawPage() {
  const navigate = useNavigate();
  const stored = localStorage.getItem("sejjUser");
  const rawUser = stored ? JSON.parse(stored) : null;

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
      if (value < 1000 && value > 0) {
        setError("Withdraw amount must be UGX 1000 or more.");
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

  if (!user) {
    console.warn("🔒 No user found in localStorage. Redirecting to login.");
    navigate("/loginpage");
    return null;
  }

  const generateTID = () => {
    const random = Math.floor(100000 + Math.random() * 900000);
    return `TRX${random}`;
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
      timeZone: "Africa/Kampala"
    });
  };

  const handleWithdraw = async () => {
    const value = parseFloat(amount);
    if (isNaN(value) || value <= 0) {
      setError("Enter a valid amount");
      return;
    }

    if (value < 1000) {
      setError("Withdraw amount must be UGX 1000 or more.");
      return;
    }

    if (value > user.account_balance) {
      setError("❌ Failed... Insufficient balance");
      return;
    }

    const tid = generateTID();
    const timestamp = formatTimestamp();

    setLoading(true);
    setMessage("Processing request...");
    setError("");

    await new Promise((resolve) => setTimeout(resolve, 4000));

    try {
      const res = await fetch(`http://localhost:3000/api/users/${user.user_id || user.id}/withdraw`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: value,
          mobile: user.mobile,
          payment_method: user.payment_method,
          transaction_id: tid
        })
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Withdrawal failed");
      } else {
        const updatedUser = {
          ...user,
          account_balance: data.balance
        };
        setUser(updatedUser);
        localStorage.setItem("sejjUser", JSON.stringify(updatedUser));
        setAmount("");

        const successMsg = `You have withdrawn UGX ${value.toLocaleString()} from Sejjpawaug on ${timestamp}.\n` +
          `Transaction ID: ${tid}.\n` +
          `Your new balance is UGX ${data.balance.toLocaleString("en-UG")}.\n` +
          `Thank you for using ${updatedUser.payment_method}.`;

        setMessage(successMsg);

        console.log("✅ Withdrawal Successful");
        console.log("🔐 User Info:", updatedUser);
        console.log("🧾 Transaction Details:");
        console.log(`  • Transaction ID: ${tid}`);
        console.log(`  • Amount Withdrawn: UGX ${value}`);
        console.log(`  • New Balance: UGX ${data.balance}`);
        console.log(`  • Date/Time: ${timestamp}`);
        console.log(`  • Payment Method: ${updatedUser.payment_method}`);
        console.log(`  • Mobile Number: ${updatedUser.mobile}`);
      }
    } catch (err) {
      console.error("💥 Server error during withdrawal:", err);
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  const onConfirmClick = () => {
    setShowConfirm(false);
    handleWithdraw();
  };

  const isValidAmount = !isNaN(parseFloat(amount)) && parseFloat(amount) >= 1000;

  return (
    <section className="min-h-screen bg-white text-gray-800 flex flex-col relative">
      <div className="px-4 py-6 max-w-md mx-auto w-full flex-grow">
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 bg-green-500 text-white px-4 py-1 rounded text-sm hover:bg-green-600"
        >
          Back
        </button>

        <h2 className="text-xl font-bold mb-6 text-center">Withdraw Funds</h2>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1">Amount (UGX)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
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
                : "bg-yellow-500 text-white hover:bg-yellow-600"
            }`}
          >
            {loading ? "Processing..." : "Withdraw"}
          </button>

          {error && (
            <pre className="text-sm text-center text-red-600 whitespace-pre-wrap mt-4">{error}</pre>
          )}

          {message && !error && (
            <pre className="text-sm text-center text-gray-700 whitespace-pre-wrap mt-4">{message}</pre>
          )}

          {showConfirm && (
            <div className="mt-6 p-4 border border-yellow-300 bg-yellow-50 rounded-md text-center">
              <h3 className="text-lg font-semibold mb-3 text-yellow-800">Confirm Withdrawal</h3>
              <p className="mb-4 text-sm">
                Are you sure you want to withdraw{" "}
                <strong>UGX {parseFloat(amount).toLocaleString()}</strong> from your balance?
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
                  className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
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