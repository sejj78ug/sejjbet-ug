import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ContactSupport() {
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const [wordCount, setWordCount] = useState(0);
  const [limitExceeded, setLimitExceeded] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [showSuccessNotice, setShowSuccessNotice] = useState(false);
  const [latestReply, setLatestReply] = useState(null);
  const [connecting, setConnecting] = useState(false);
  const [replyVisible, setReplyVisible] = useState(true);
  const [animatedText, setAnimatedText] = useState("Connecting you to support staff...!");
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("sejjUser");
    if (stored) {
      const parsed = JSON.parse(stored);
      setUser(parsed);
    }

    // Reset submitted to avoid triggering fetch on page load
    setSubmitted(false);
  }, []);

  useEffect(() => {
    if (!submitted || !user?.user_id) return;

    const fetchLatestReply = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/support?user_id=${user.user_id}`);
        const data = await res.json();

        if (res.ok && Array.isArray(data.messages) && data.messages.length > 0) {
          const sorted = [...data.messages].sort((a, b) =>
            new Date(b.replied_at || b.updated_at) - new Date(a.replied_at || a.updated_at)
          );
          const latest = sorted[0];

          setLatestReply({
            message: latest.message,
            submitted_at: latest.submitted_at,
            reply: latest.admin_reply,
            replied_at: latest.replied_at,
            status: latest.status,
            is_read: latest.is_read,
            id: latest.id,
          });

          if (latest.admin_reply && latest.is_read === 0) {
            await fetch(`http://localhost:3000/api/support/${latest.id}/read`, {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ is_read: 1 }),
            });
          }

          setConnecting(true);
          let dots = 0;
          const interval = setInterval(() => {
            dots = (dots + 1) % 4;
            setAnimatedText(`Connecting you to support staff${"!".repeat(dots)}`);
          }, 500);

          setTimeout(() => {
            clearInterval(interval);
            setConnecting(false);
            setReplyVisible(true);
            setTimeout(() => setReplyVisible(false), 20000);
          }, 3000);
        }
      } catch (err) {
        console.error("Error fetching support messages:", err);
      }
    };

    fetchLatestReply();
  }, [submitted]);
    const handleChange = (e) => {
    const input = e.target.value;
    const words = input.trim().split(/\s+/).filter(Boolean);
    const count = words.length;

    if (count <= 100) {
      setForm({ ...form, message: input });
      setWordCount(count);
      setLimitExceeded(false);
    } else {
      setWordCount(count);
      setLimitExceeded(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.message || limitExceeded || !confirmed) return;

    const payload = {
      user_id: Number(user?.user_id) || null,
      first_name: user?.first_name?.trim() || null,
      last_name: user?.last_name?.trim() || null,
      mobile: user?.mobile?.trim() || null,
      district: user?.district?.trim() || null,
      message: form.message.trim(),
    };

    try {
      const res = await fetch("http://localhost:3000/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        setSubmitted(true);
        setResponseMessage(data.message || "Message sent.");
        setForm({ message: "" });
        setWordCount(0);
        setLimitExceeded(false);
        setConfirmed(false);
        setShowSuccessNotice(true);

        setTimeout(() => {
          setShowSuccessNotice(false);
          setSubmitted(false);
        }, 2000);
      } else {
        setResponseMessage(data.error || "Something went wrong.");
      }
    } catch (err) {
      console.error("Error submitting support message:", err);
      setResponseMessage("Network error. Please try again.");
    }
  };

  if (!user) return null;
    return (
    <section className="max-w-xl mx-auto mt-10 p-6 bg-white border border-gray-300 rounded-lg shadow relative">
      {/* Top-left Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 bg-pawaGreen text-white px-4 py-1 rounded text-sm hover:bg-green-600"
      >
        Back
      </button>

      {/* Top-right Reply Box */}
      {latestReply && (
        <div className="absolute top-4 right-4 bg-white border border-gray-300 rounded-lg shadow-md p-4 w-72 text-sm">
          {/* User Message */}
          <div className="mb-2 flex flex-col items-end">
            <div className="text-gray-600 font-semibold mb-1 text-right">You</div>
            <div className="bg-green-100 border border-green-300 rounded-2xl px-4 py-2 text-gray-800 max-w-[80%] self-end whitespace-pre-wrap">
              {latestReply.message}
            </div>
            <div className="text-xs text-gray-500 mt-1 text-right">
               {latestReply.submitted_at}
            </div>
          </div>

          {/* Admin Reply */}
          <div className="flex flex-col items-start">
            <div className="text-gray-600 font-semibold mb-1">SupportTeam</div>

            {connecting ? (
              <div className="bg-blue-50 border border-blue-300 rounded-2xl px-4 py-2 text-blue-700 animate-pulse max-w-[80%] whitespace-pre-wrap">
                {animatedText}
              </div>
            ) : replyVisible ? (
              <>
                <div className="bg-gray-100 border border-gray-300 rounded-2xl px-4 py-2 text-gray-800 max-w-[80%] whitespace-pre-wrap">
                  {latestReply.reply || "⏳ Awaiting reply..."}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                   {latestReply.replied_at || "Not yet replied"}
                </div>
                <button
                  onClick={() => setReplyVisible(false)}
                  className="mt-2 text-sm text-gray-600 underline"
                >
                  Hide reply
                </button>
              </>
            ) : (
              <button
                onClick={() => setReplyVisible(true)}
                className="mt-2 text-sm text-blue-600 underline"
              >
                Read reply
              </button>
            )}
          </div>
        </div>
      )}

      <h2 className="text-xl font-bold mb-6 text-gray-800 text-center">Contact Support</h2>

      {/* Success Notice */}
      {showSuccessNotice && (
        <div className="text-center text-green-700 bg-green-50 border border-green-300 rounded p-4 mb-4">
          Dear, <span className="font-semibold">{user.first_name}</span> your message request was received.<br />
          We look forward to working on you. Thank you for choosing us!
        </div>
      )}
            {!submitted && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-4">
            <div className="w-1/2">
              <label className="block text-sm font-medium text-gray-700">First Name</label>
              <input
                type="text"
                value={user.first_name || ""}
                disabled
                className="mt-1 block w-full border border-gray-300 rounded px-3 py-2 bg-gray-100"
              />
            </div>
            <div className="w-1/2">
              <label className="block text-sm font-medium text-gray-700">Last Name</label>
              <input
                type="text"
                value={user.last_name || ""}
                disabled
                className="mt-1 block w-full border border-gray-300 rounded px-3 py-2 bg-gray-100"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Mobile Number</label>
            <input
              type="text"
              value={user.mobile || ""}
              disabled
              className="mt-1 block w-full border border-gray-300 rounded px-3 py-2 bg-gray-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">District</label>
            <input
              type="text"
              value={user.district || ""}
              disabled
              className="mt-1 block w-full border border-gray-300 rounded px-3 py-2 bg-gray-100"
            />
          </div>

          {user.email && (
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                value={user.email}
                disabled
                className="mt-1 block w-full border border-gray-300 rounded px-3 py-2 bg-gray-100"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700">Your Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={4}
              className="mt-1 block w-full border border-gray-300 rounded px-3 py-2"
              required
            />
            <div className="text-sm mt-1 text-gray-600">
              Word count: {Math.min(wordCount, 1000)} / 1000
            </div>
            {limitExceeded && (
              <div className="text-red-600 text-sm mt-1">
                ❌ Message exceeds the 100-word limit. Extra words will not be submitted.
              </div>
            )}
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Preview</label>
            <div className="p-3 border border-gray-300 rounded bg-gray-50 text-sm text-gray-800 whitespace-pre-wrap">
              {form.message.trim().split(/\s+/).slice(0, 100).join(" ")}
            </div>
          </div>

          <div className="mt-4 flex items-center">
            <input
              type="checkbox"
              id="confirm"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="mr-2"
            />
            <label htmlFor="confirm" className="text-sm text-gray-700">
              I confirm that my message is accurate and ready to send.
            </label>
          </div>

          {responseMessage && (
            <div className="text-red-600 text-sm text-center">{responseMessage}</div>
          )}

          <button
            type="submit"
            disabled={limitExceeded || !confirmed}
            className={`px-4 py-2 rounded text-white ${
              limitExceeded || !confirmed
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-pawaGreen hover:bg-green-600"
            }`}
          >
            Send Message
          </button>
        </form>
      )}
    </section>
  );
}