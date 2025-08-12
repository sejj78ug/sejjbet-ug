import React, { useEffect, useState } from "react";

export default function UserStatsWidget() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingUserId, setEditingUserId] = useState(null);
  const [editFields, setEditFields] = useState({
    first_name: "",
    last_name: "",
    account_balance: "",
  });

  useEffect(() => {
    fetch("http://localhost:3000/api/users")
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then(data => {
        const sorted = [...data].sort((a, b) => a.id - b.id);
        setUsers(sorted);
        setFilteredUsers(sorted);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching users:", err);
        setError("Could not load user data.");
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const term = searchTerm.toLowerCase();
    const filtered = users.filter(user =>
      user.first_name?.toLowerCase().includes(term) ||
      user.last_name?.toLowerCase().includes(term) ||
      user.mobile?.toLowerCase().includes(term) ||
      user.district?.toLowerCase().includes(term) ||
      user.country?.toLowerCase().includes(term)
    );
    setFilteredUsers(filtered);
  }, [searchTerm, users]);

  const handleDelete = async id => {
    if (!confirm("Are you sure you want to delete this user?")) return;

    try {
      const res = await fetch(`http://localhost:3000/api/users/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Delete failed");

      setUsers(prev => prev.filter(user => user.id !== id));
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete user.");
    }
  };

  const handleUpdate = id => {
    const user = users.find(u => u.id === id);
    setEditingUserId(id);
    setEditFields({
      first_name: user.first_name || "",
      last_name: user.last_name || "",
      account_balance: user.account_balance || "",
    });
  };

  const handleFieldChange = (field, value) => {
    setEditFields(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmitUpdate = async () => {
    try {
      const payload = {
        first_name: editFields.first_name.trim(),
        last_name: editFields.last_name.trim(),
        account_balance: parseFloat(
          editFields.account_balance.replace(/[^\d.-]/g, "")
        )
      };

      if (
        !payload.first_name ||
        !payload.last_name ||
        isNaN(payload.account_balance)
      ) {
        alert("Invalid input. Please check all fields.");
        return;
      }

      const res = await fetch(`http://localhost:3000/api/users/${editingUserId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Update failed");

      const updatedUser = await res.json();
      setUsers(prev =>
        prev.map(user =>
          user.id === editingUserId ? { ...user, ...updatedUser } : user
        )
      );
      setEditingUserId(null);
    } catch (err) {
      console.error("Update error:", err);
      alert("Failed to update user.");
    }
  };
    if (loading) {
    return (
      <div className="bg-white p-4 rounded shadow col-span-full">
        <p className="text-sm text-gray-500">Loading users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-4 rounded shadow col-span-full">
        <p className="text-sm text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded shadow col-span-full overflow-auto">
      <h2 className="text-base font-semibold mb-3">Registered Users</h2>

      <div className="mb-4">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search by name, mobile, district, country..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
        />
      </div>

      <table className="min-w-full text-xs text-left border border-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-2 py-1 border-b">ID</th>
            <th className="px-2 py-1 border-b">First Name</th>
            <th className="px-2 py-1 border-b">Last Name</th>
            <th className="px-2 py-1 border-b">Mobile</th>
            <th className="px-2 py-1 border-b">District</th>
            <th className="px-2 py-1 border-b">Country</th>
            <th className="px-2 py-1 border-b">Payment Method</th>
            <th className="px-2 py-1 border-b">Account Balance</th>
            <th className="px-2 py-1 border-b">Wallet ID</th>
            <th className="px-2 py-1 border-b">Wallet Created</th>
            <th className="px-2 py-1 border-b">User Created</th>
            <th className="px-2 py-1 border-b">Password</th>
            <th className="px-2 py-1 border-b">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map(user => (
            <tr key={user.id} className="border-t hover:bg-gray-50">
              <td className="px-2 py-1">{user.id}</td>
              <td className="px-2 py-1">
                {editingUserId === user.id ? (
                  <input
                    type="text"
                    name="first_name"
                    id={`first_name_${user.id}`}
                    value={editFields.first_name}
                    onChange={e => handleFieldChange("first_name", e.target.value)}
                    className="border px-1 py-0.5 text-xs w-full"
                  />
                ) : (
                  user.first_name
                )}
              </td>
              <td className="px-2 py-1">
                {editingUserId === user.id ? (
                  <input
                    type="text"
                    name="last_name"
                    id={`last_name_${user.id}`}
                    value={editFields.last_name}
                    onChange={e => handleFieldChange("last_name", e.target.value)}
                    className="border px-1 py-0.5 text-xs w-full"
                  />
                ) : (
                  user.last_name
                )}
              </td>
              <td className="px-2 py-1">{user.mobile}</td>
              <td className="px-2 py-1">{user.district || "-"}</td>
              <td className="px-2 py-1">{user.country || "-"}</td>
              <td className="px-2 py-1">{user.payment_method}</td>
              <td className="px-2 py-1">
                {editingUserId === user.id ? (
                  <input
                    type="text"
                    name="account_balance"
                    id={`account_balance_${user.id}`}
                    value={editFields.account_balance}
                    onChange={e => handleFieldChange("account_balance", e.target.value)}
                    className="border px-1 py-0.5 text-xs w-full"
                  />
                ) : (
                  user.account_balance
                )}
              </td>
              <td className="px-2 py-1">{user.wallet_id || "-"}</td>
              <td className="px-2 py-1">{user.wallet_created_at || "-"}</td>
              <td className="px-2 py-1">{user.created_at || "-"}</td>
              <td className="px-2 py-1 break-all text-gray-600">
                {user.password || "-"}
              </td>
              <td className="px-2 py-1 flex gap-2">
                {editingUserId === user.id ? (
                  <button
                    onClick={handleSubmitUpdate}
                    className="text-green-600 hover:underline"
                  >
                    Submit
                  </button>
                ) : (
                  <button
                    onClick={() => handleUpdate(user.id)}
                    className="text-blue-600 hover:underline"
                  >
                    Update
                  </button>
                )}
                <button
                  onClick={() => handleDelete(user.id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}