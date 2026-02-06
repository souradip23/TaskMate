import React, { useEffect, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import { InputWrapper, FIELDS, BUTTONCLASSES } from '../assets/dummy';
import { Eye, EyeOff, Zap } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const INITIAL_FORM = { email: '', password: '' };
const API_URL = 'http://localhost:4000';

const Login = ({ onSubmit, onSwitchMode }) => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  // Restore session if token exists
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    (async () => {
      try {
        const { data } = await axios.get(`${API_URL}/api/user/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (data.success) {
          onSubmit?.({ token, userId: data.user._id, ...data.user });
          toast.success('Session restored. Redirecting...');
          navigate('/');
        } else {
          localStorage.clear();
        }
      } catch {
        localStorage.clear();
      }
    })();
  }, [navigate, onSubmit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rememberMe) {
      toast.error("Please enable 'Remember Me' to login.");
      return;
    }

    setLoading(true);
    try {
      const { data } = await axios.post(`${API_URL}/api/user/login`, formData);
      if (!data.token) throw new Error(data.message || 'Login Failed');

      localStorage.setItem('token', data.token);
      localStorage.setItem('userId', data.user._id);

      toast.success('Login successful! Redirecting...');
      setFormData(INITIAL_FORM);
      onSubmit?.({ token: data.token, userId: data.user._id, ...data.user });

      setTimeout(() => navigate('/'), 1000);
    } catch (err) {
      const msg = err.response?.data?.message || err.message;
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md bg-white w-full shadow-lg border border-purple-100 rounded-xl p-8">
      <ToastContainer position="top-center" autoClose={3000} hideProgressBar />
      <div className="mb-6 text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-fuchsia-500 to-purple-600 rounded-full mx-auto flex items-center justify-center mb-4">
          <Zap className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Welcome Back</h2>
        <p className="text-gray-500 text-sm mt-1">Sign in to continue</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {FIELDS.filter(f => f.name !== 'name').map(({ name, type, placeholder, icon: Icon, isPassword }) => (
          <div key={name} className={InputWrapper}>
            <Icon className="text-purple-500 w-5 h-5 mr-2" />
            <input
              type={isPassword && showPassword ? 'text' : type}
              placeholder={placeholder}
              value={formData[name]}
              onChange={(e) => setFormData({ ...formData, [name]: e.target.value })}
              className="w-full focus:outline-none text-sm text-gray-700"
              required
            />
            {isPassword && (
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="ml-2 text-gray-500 hover:text-purple-500 transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            )}
          </div>
        ))}

        <div className="flex items-center">
          <input
            type="checkbox"
            id="rememberMe"
            checked={rememberMe}
            onChange={() => setRememberMe(!rememberMe)}
            className="h-4 w-4 text-purple-500 focus:ring-purple-400 border-gray-300 rounded"
            required
          />
          <label htmlFor="rememberMe" className="ml-2 block text-sm text-gray-700">Remember Me</label>
        </div>

        <button type="submit" className={BUTTONCLASSES} disabled={loading}>
          {loading ? 'Logging in...' : <>
            <Zap className="w-4 h-4" /> Login
          </>}
        </button>
      </form>

      <p className="text-center text-sm text-gray-600 mt-6">
        Don't have an account?{' '}
        <button
          type="button"
          className="text-purple-600 hover:text-purple-700 hover:underline font-medium transition-colors"
          onClick={onSwitchMode}
        >
          Sign Up
        </button>
      </p>
    </div>
  );
};

export default Login;
