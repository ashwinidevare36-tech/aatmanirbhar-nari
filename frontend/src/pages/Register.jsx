
import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    role: ''
  });

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    try {+-396301
      const response = await fetch(
        'https://aatmanirbhar-nari-ia34.onrender.com/api/auth/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      setMessage('Registration Successful! You can Login now.');

      setFormData({
        fullName: '',
        email: '',
        phone: '',
        password: '',
        role: ''
      });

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
        <h3>Create Account</h3>
        <p>Join our women entrepreneur community.</p>

        {message && <p>{message}</p>}

        <form onSubmit={handleRegister}>

          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            placeholder="Enter your name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter phone number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Create password (minimum 6 characters)"
            value={formData.password}
            onChange={handleChange}
            minLength="6"
            required
          />

          <label>Register As</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
          >
            <option value="">Select your role</option>
            <option value="entrepreneur">Women Entrepreneur</option>
            <option value="customer">Customer</option>
          </select>

          <button
            type="submit"
            className="auth-btn"
            disabled={loading}
          >
            {loading ? 'Please Wait...' : 'Create Account'}
          </button>

        </form>

        <p className="auth-bottom">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>

      </div>
    </div>
  );
}

export default Register;
