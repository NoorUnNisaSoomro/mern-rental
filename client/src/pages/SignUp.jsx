import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import OAuth from '../components/OAuth';
import { motion } from 'framer-motion';

export default function SignUp() {
  const [formData, setFormData] = useState({});
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success === false) {
        setLoading(false);
        setError(data.message);
        return;
      }
      setLoading(false);
      setError(null);
      navigate('/sign-in');
    } catch (error) {
      setLoading(false);
      setError(error.message);
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 via-blue-50 to-teal-100 min-h-screen flex items-center justify-center pt-24 md:pt-28">
      <motion.div
        className="bg-white/80 backdrop-blur-lg border border-white/50 shadow-2xl rounded-3xl p-8 md:p-10 w-full max-w-md"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl font-extrabold text-center mb-8 bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-blue-700 drop-shadow-md">
          Sign Up
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            type="text"
            placeholder="Username"
            className="border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            id="username"
            onChange={handleChange}
          />
          <input
            type="email"
            placeholder="Email"
            className="border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            id="email"
            onChange={handleChange}
          />
          <input
            type="password"
            placeholder="Password"
            className="border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            id="password"
            onChange={handleChange}
          />

          <button
            disabled={loading}
            className="bg-gradient-to-r from-teal-600 to-blue-700 text-white py-3 rounded-lg font-semibold uppercase tracking-wide hover:opacity-90 transition-all disabled:opacity-80 shadow-md"
          >
            {loading ? 'Loading...' : 'Sign Up'}
          </button>

          <OAuth />
        </form>

        <div className="flex justify-center gap-2 mt-6 text-slate-700">
          <p>Already have an account?</p>
          <Link to="/sign-in">
            <span className="text-blue-700 font-semibold hover:underline">
              Sign in
            </span>
          </Link>
        </div>

        {error && <p className="text-red-500 text-center mt-5">{error}</p>}
      </motion.div>
    </div>
  );
}
