
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../App.css';

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    setMessage('');
    setLoading(true);

    try {
      const response = await fetch(
        'https://aatmanirbhar-nari-ia34.onrender.com/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        }
      );

      const responseText = await response.text();

      let data;

      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error(
          'Server returned HTML instead of JSON. Check backend API route.'
        );
      }

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      setMessage('Login Successful!');

      setFormData({
        email: '',
        password: ''
      });

      // Redirect according to user role
      if (data.user.role === 'admin') {
        navigate('/admin-dashboard');
      } 
      else if (data.user.role === 'entrepreneur') {
        navigate('/dashboard');
      } 
      else if (data.user.role === 'customer') {
        navigate('/customer-dashboard');
      } 
      else {
        throw new Error('Invalid user role');
      }

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <h2>Aatmanirbhar Nari</h2>

        <h3>Welcome Back!</h3>

        <p>Login to continue your journey.</p>

        {message && (
          <p style={{ color: 'red', wordBreak: 'break-word' }}>
            {message}
          </p>
        )}

        <form onSubmit={handleLogin}>

          <label>Email Address</label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="auth-btn"
            disabled={loading}
          >
            {loading ? 'Please Wait...' : 'Login'}
          </button>

        </form>

        <p className="auth-bottom">
          Don't have an account?
          <Link to="/register"> Register</Link>
        </p>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>

      </div>
    </div>
  );
}

export default Login;
