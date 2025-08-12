import React, { useState, useEffect } from "react";
import { EnvelopeOpenIcon } from "@heroicons/react/24/outline";

export default function SupportInboxWidget() {
  const [messages, setMessages] = useState([]);
  const [replyMap, setReplyMap] = useState({});
  const [loadingMap, setLoadingMap] = useState({});
  const [readMap, setReadMap] = useState({});
  const [repliedMap, setRepliedMap] = useState({});

  const fetchMessages = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/support");
      const data = await res.json();

      const msgs = Array.isArray(data.messages)
        ? data.messages
        : Array.isArray(data.data)
        ? data.data
        : [];

      console.log("Fetched messages:", msgs);
      setMessages(msgs);

      const initialReadMap = {};
      const initialReplyMap = {};
      const initialRepliedMap = {};

      msgs.forEach(msg => {
        initialReadMap[msg.id] =
          msg.status === "Read" || msg.status === "Resolved" || msg.is_read === 1;
        initialReplyMap[msg.id] = "";
        initialRepliedMap[msg.id] = msg.replied_at || null;
      });

      setReadMap(initialReadMap);
      setReplyMap(initialReplyMap);
      setRepliedMap(initialRepliedMap);
    } catch (err) {
      console.error("Fetch messages error:", err);
    }
  };

  const formatDate = iso => {
    if (!iso) return "--";
    const d = new Date(iso);
    return d.toLocaleString("en-UG", {
      timeZone: "Africa/Kampala",
      weekday: "long",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleReplyChange = (id, value) => {
    setReplyMap(prev => ({ ...prev, [id]: value }));
  };

  const handleReplySubmit = async id => {
    const reply = replyMap[id];
    if (!reply || reply.length < 5) return;

    setLoadingMap(prev => ({ ...prev, [id]: true }));

    try {
      const res = await fetch(`http://localhost:3000/api/support/${id}/reply`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reply })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        await fetchMessages();
        setReplyMap(prev => ({ ...prev, [id]: "" }));
        setReadMap(prev => ({ ...prev, [id]: true }));
      }
    } catch (err) {
      console.error("Reply error:", err);
    } finally {
      setLoadingMap(prev => ({ ...prev, [id]: false }));
    }
  };

  const markAsRead = async id => {
    try {
      const res = await fetch(`http://localhost:3000/api/support/${id}/read`, {
        method: "PATCH"
      });
      if (res.ok) {
        await fetchMessages();
      }
    } catch (err) {
      console.error("Mark as read error:", err);
    }
  };

  const userMessageCounts = messages.reduce((acc, msg) => {
    const key = msg.user_id;
    if (!acc[key]) {
      acc[key] = {
        count: 0,
        name: `${msg.first_name} ${msg.last_name}`,
        mobile: msg.mobile,
        district: msg.district
      };
    }
    acc[key].count += 1;
    return acc;
  }, {});

  const classifyMessage = msg => {
    const lower = msg.message.toLowerCase();
    if (lower.includes("deposit") || lower.includes("payment")) return "Deposit Issues";
    if (lower.includes("withdraw") || lower.includes("cash out")) return "Withdrawal Issues";
    if (lower.includes("loading") || lower.includes("not opening") || lower.includes("bug")) return "App Bugs";
    if (lower.includes("login") || lower.includes("password")) return "Login Problems";
    if (lower.includes("bonus") || lower.includes("promo")) return "Bonus Queries";
    if (lower.includes("bet") || lower.includes("settlement")) return "Bet Settlement";
    if (lower.includes("delay") || lower.includes("long")) return "Delay Complaints";
    if (lower.includes("verify") || lower.includes("documents")) return "Verification Help";
    return "General";
  };

  const categoryCounts = messages.reduce((acc, msg) => {
    const category = classifyMessage(msg);
    acc[category] = (acc[category] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="bg-white shadow-md rounded-lg p-4 space-y-6">
      <h2 className="text-lg font-semibold flex items-center gap-2">
        <EnvelopeOpenIcon className="h-5 w-5 text-indigo-600" />
        Support Inbox (Admin View)
      </h2>

      {/* 🧠 Category Overview Table */}
      <div className="overflow-x-auto text-sm">
        <table className="min-w-full border border-indigo-200 rounded-md shadow-sm mb-4">
          <thead className="bg-indigo-50 text-indigo-800">
            <tr>
              <th className="p-2 border text-left">🗂️ Category</th>
              <th className="p-2 border text-center">📨 Count</th>
              <th className="p-2 border text-left">💬 Auto Reply</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(categoryCounts).map(([cat, count]) => (
              <tr key={cat} className="hover:bg-indigo-50 transition">
                <td className="p-2 border font-medium text-indigo-700">{cat}</td>
                <td className="p-2 border text-center font-semibold text-indigo-600">{count}</td>
                <td className="p-2 border text-gray-700 text-xs">Reply handled by backend</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 👤 Summary Table by User */}
      <div className="overflow-x-auto text-sm">
        <table className="min-w-full border border-gray-200 mb-4">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-2 border">User</th>
              <th className="p-2 border">Mobile</th>
              <th className="p-2 border">District</th>
              <th className="p-2 border text-center">Total</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(userMessageCounts).map(([userId, info]) => (
              <tr key={userId}>
                <td className="p-2 border font-medium">{info.name}</td>
                <td className="p-2 border">{info.mobile}</td>
                <td className="p-2 border">{info.district}</td>
                <td className="p-2 border text-center">{info.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 📋 Full Message Table */}
      <div className="overflow-x-auto text-xs">
        <table className="min-w-full border border-gray-200">
          <thead className="bg-gray-50 text-gray-700">
            <tr>
              {[
                "ID", "User", "First", "Last", "Mobile", "District",
                "Message", "Submitted", "Updated", "Status",
                "Is Read", "Reply", "Replied"
              ].map(label => (
                <th key={label} className="p-1 border whitespace-nowrap">{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {messages.map(msg => (
              <tr key={msg.id} className="align-top">
                <td className="p-1 border text-center">{msg.id}</td>
                <td className="p-1 border text-center">{msg.user_id}</td>
                <td className="p-1 border">{msg.first_name}</td>
                <td className="p-1 border">{msg.last_name}</td>
                <td className="p-1 border">{msg.mobile}</td>
                <td className="p-1 border">{msg.district}</td>
                <td className="p-1 border max-w-xs break-words">{msg.message}</td>
                <td className="p-1 border text-gray-600">{formatDate(msg.submitted_at)}</td>
                <td className="p-1 border text-gray-600">{formatDate(msg.updated_at)}</td>
                <td className="p-1 border whitespace-nowrap">
                  <span
                    className={`px-2 py-0.5 rounded text-xs ${
                      msg.status === "Resolved"
                        ? "bg-green-100 text-green-700"
                        : msg.status === "Read"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {msg.status}
                  </span>
                </td>
                <td className="p-1 border text-center">{msg.is_read ? "✅" : "❌"}</td>
                <td className="p-1 border text-gray-700">
                  {msg.admin_reply && msg.admin_reply.length > 0
                    ? msg.admin_reply
                    : <span className="italic text-gray-400">Awaiting reply</span>}
                </td>
                <td className="p-1 border text-gray-600">{formatDate(msg.replied_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
