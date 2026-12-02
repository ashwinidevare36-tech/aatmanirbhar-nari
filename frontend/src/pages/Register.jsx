
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../App.css';

const API_URL = 'https://aatmanirbhar-nari-ia34.onrender.com';

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    role: 'entrepreneur'
  });

  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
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
    setMessageType('');

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setMessage('Please enter a valid 10-digit phone number.');
      setMessageType('error');
      return;
    }

    if (formData.password.length < 8) {
      setMessage('Password must contain at least 8 characters.');
      setMessageType('error');
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || result.error || 'Registration failed.');
      }

      setMessage('Registration successful! You can login now.');
      setMessageType('success');

      setFormData({
        fullName: '',
        email: '',
        phone: '',
        password: '',
        role: 'entrepreneur'
      });

      setTimeout(() => {
        navigate('/login');
      }, 1800);

    } catch (error) {
      setMessage(error.message || 'Something went wrong. Please try again.');
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      <div className="register-left">
        <Link to="/" className="register-brand">
          <span>✿</span>
          Aatmanirbhar Nari
        </Link>

        <div className="register-welcome">
          <span className="register-tag">EMPOWER • GROW • SUCCEED</span>

          <h1>Your Journey to Independence Starts Here.</h1>

          <p>
            Join a community that supports women entrepreneurs
            and helps small businesses reach new customers.
          </p>

          <div className="register-benefits">
            <div>
              <span>✓</span>
              Create your business profile
            </div>
            <div>
              <span>✓</span>
              Connect with potential customers
            </div>
            <div>
              <span>✓</span>
              Showcase your products and services
            </div>
          </div>
        </div>

        <div className="register-left-footer">
          Together, we grow stronger. ♡
        </div>
      </div>

      <div className="register-right">
        <div className="register-form-card">

          <div className="register-mobile-brand">
            <span>✿</span> Aatmanirbhar Nari
          </div>

          <span className="register-form-tag">JOIN OUR COMMUNITY</span>

          <h2>Create Your Account</h2>

          <p className="register-subtitle">
            Fill in your details and get started today.
          </p>

          {message && (
            <div className={`register-message ${messageType}`}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="register-field">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
                autoComplete="name"
              />
            </div>

            <div className="register-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
              />
            </div>

            <div className="register-field">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="10-digit mobile number"
                value={formData.phone}
                onChange={handleChange}
                maxLength="10"
                inputMode="numeric"
                required
                autoComplete="tel"
              />
            </div>

            <div className="register-field">
              <label>Password</label>

              <div className="register-password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Minimum 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  minLength="8"
                  required
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  className="register-show-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="register-field">
              <label>I want to join as</label>

              <div className="register-role-options">

                <button
                  type="button"
                  className={formData.role === 'entrepreneur' ? 'selected' : ''}
                  onClick={() => setFormData({
                    ...formData,
                    role: 'entrepreneur'
                  })}
                >
                  <span>👩‍💼</span>
                  <strong>Entrepreneur</strong>
                  <small>I want to grow my business</small>
                </button>

                <button
                  type="button"
                  className={formData.role === 'customer' ? 'selected' : ''}
                  onClick={() => setFormData({
                    ...formData,
                    role: 'customer'
                  })}
                >
                  <span>🛍️</span>
                  <strong>Customer</strong>
                  <small>I want to discover businesses</small>
                </button>

              </div>
            </div>

            <button
              type="submit"
              className="register-submit-btn"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Create Account →'}
            </button>

          </form>

          <p className="register-login-text">
            Already have an account?
            {' '}
            <Link to="/login">Login here</Link>
          </p>

          <Link to="/" className="register-home-link">
            ← Back to Home
          </Link>

        </div>
      </div>

    </div>
  );
}

export default Register;
