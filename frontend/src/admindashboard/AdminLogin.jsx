import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminPageFooter from './AdminPageFooter';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('adminLoggedIn');
    if (isLoggedIn) navigate('/admindashboard');
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!username || !password) {
      setError('Username and password are required');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('adminLoggedIn', 'true');
        localStorage.setItem('adminUsername', username);
        navigate('/admindashboard');
      } else {
        setError(data.message || 'Invalid credentials');
      }
    } catch (err) {
      setError('Server error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gray-100">
      {/* Main Content */}
      <div className="flex-grow flex items-center justify-center px-4 py-10">
        <div className="bg-green-100 shadow-xl rounded-xl p-8 w-full max-w-md border border-green-300">
          <h2 className="text-3xl font-bold mb-4 text-center text-green-800">Welcome Back, Admin</h2>
          <p className="text-sm text-center text-green-700 mb-6">
            Please enter your credentials to access the dashboard.
          </p>

          {error && (
            <div className="mb-4 text-red-600 text-sm text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="bg-white rounded-md p-4 shadow-sm border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 bg-gray-50 text-gray-800"
                placeholder="admin"
                disabled={loading}
              />
            </div>

            <div className="bg-white rounded-md p-4 shadow-sm border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 bg-gray-50 text-gray-800"
                placeholder="••••••••"
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              className={`w-full py-2 rounded-md font-semibold transition ${
                loading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-green-600 hover:bg-green-700 text-white'
              }`}
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Log In'}
            </button>
          </form>
        </div>
      </div>

      {/* Sticky Footer */}
      <AdminPageFooter />
    </div>
  );
}