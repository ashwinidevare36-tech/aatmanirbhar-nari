
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../App.css';

const API_URL = 'https://aatmanirbhar-nari-ia34.onrender.com';

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const rawResponse = await response.text();

      let result;

      try {
        result = JSON.parse(rawResponse);
      } catch {
        throw new Error('Server response error. Please try again later.');
      }

      if (!response.ok) {
        throw new Error(result.message || result.error || 'Login failed.');
      }

      if (!result.token || !result.user) {
        throw new Error('Invalid login response from server.');
      }

      localStorage.setItem('token', result.token);
      localStorage.setItem('user', JSON.stringify(result.user));

      const role = result.user.role;

      if (role === 'admin') {
        navigate('/admin-dashboard');
      } else if (role === 'entrepreneur') {
        navigate('/dashboard');
      } else if (role === 'customer') {
        navigate('/customer-dashboard');
      } else {
        setMessage('Your account role is not recognized.');
      }

    } catch (error) {
      setMessage(error.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <section className="login-left">

        <Link to="/" className="login-brand">
          <span>✿</span>
          Aatmanirbhar Nari
        </Link>

        <div className="login-welcome">
          <span className="login-tag">WELCOME BACK</span>

          <h1>Believe in Yourself. Build Your Dreams.</h1>

          <p>
            Your business journey continues here.
            Connect, showcase your talent and grow with confidence.
          </p>

          <div className="login-quote">
            <span>“</span>
            Every woman has the power to create something wonderful.
          </div>
        </div>

        <div className="login-left-footer">
          Empowering Women Entrepreneurs ♡
        </div>

      </section>

      <section className="login-right">

        <div className="login-form-card">

          <div className="login-mobile-brand">
            <span>✿</span> Aatmanirbhar Nari
          </div>

          <span className="login-form-tag">YOUR SPACE IS WAITING</span>

          <h2>Welcome Back!</h2>

          <p className="login-subtitle">
            Login to continue your journey.
          </p>

          {message && (
            <div className="login-message">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="login-field">
              <label>Email Address</label>

              <input
                type="email"
                name="email"
                placeholder="Enter your registered email"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
              />
            </div>

            <div className="login-field">
              <label>Password</label>

              <div className="login-password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  className="login-show-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="login-submit-btn"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login to Account →'}
            </button>

          </form>

          <div className="login-register-section">
            <p>Don't have an account?</p>
            <Link to="/register">Create New Account</Link>
          </div>

          <Link to="/" className="login-home-link">
            ← Back to Home
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Login;
