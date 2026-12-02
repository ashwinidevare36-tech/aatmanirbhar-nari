
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import '../App.css';

function CustomerInquiry() {
  const location = useLocation();
  const navigate = useNavigate();

  const businessId = location.state?.businessId;
  const businessName = location.state?.businessName || 'Selected Business';

  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    phone: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({
    type: '',
    text: ''
  });

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/login');
      return;
    }

    if (!businessId) {
      setAlert({
        type: 'error',
        text: 'Business details are missing. Please select a business again.'
      });
      return;
    }

    if (!formData.customerName.trim() ||
        !formData.email.trim() ||
        !formData.phone.trim() ||
        !formData.message.trim()) {
      setAlert({
        type: 'error',
        text: 'Please fill in all fields.'
      });
      return;
    }

    setLoading(true);
    setAlert({ type: '', text: '' });

    try {
      const response = await fetch(
        'https://aatmanirbhar-nari-ia34.onrender.com/api/inquiry',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            businessId,
            ...formData
          })
        }
      );

      const text = await response.text();
      let data = {};

      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        throw new Error('Invalid server response. Please try again.');
      }

      if (!response.ok) {
        throw new Error(data.message || 'Unable to send inquiry.');
      }

      setAlert({
        type: 'success',
        text: 'Your inquiry has been sent successfully!'
      });

      setFormData({
        customerName: '',
        email: '',
        phone: '',
        message: ''
      });

    } catch (error) {
      setAlert({
        type: 'error',
        text: error.message || 'Something went wrong.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="customer-inquiry-page">
      <header className="inquiry-navbar">
        <Link to="/customer-dashboard" className="inquiry-brand">
          <span className="inquiry-brand-icon">✿</span>
          <span>Aatmanirbhar Nari</span>
        </Link>

        <Link to="/customer-dashboard" className="inquiry-nav-back">
          ← Back to Businesses
        </Link>
      </header>

      <main className="inquiry-main">
        <section className="inquiry-intro">
          <span className="inquiry-tag">♡ CONNECT WITH ENTREPRENEURS</span>
          <h1>Let's Start a Conversation</h1>
          <p>
            Have a question or want to know more? Send your inquiry
            directly to the business owner.
          </p>

          <div className="inquiry-decoration">
            <span>✦</span>
            <span>♡</span>
            <span>✿</span>
          </div>
        </section>

        <section className="inquiry-form-card">
          <div className="inquiry-selected-business">
            <div className="inquiry-business-icon">✿</div>
            <div>
              <span>YOU ARE CONTACTING</span>
              <h2>{businessName}</h2>
            </div>
          </div>

          <div className="inquiry-form-heading">
            <h2>Send Your Inquiry</h2>
            <p>Fill in your details and we'll connect you with the owner.</p>
          </div>

          {alert.text && (
            <div className={`inquiry-alert ${alert.type}`}>
              {alert.type === 'success' ? '✓ ' : '⚠ '}
              {alert.text}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="inquiry-fields-grid">
              <div className="inquiry-field">
                <label htmlFor="customerName">Your Full Name *</label>
                <input
                  id="customerName"
                  name="customerName"
                  type="text"
                  placeholder="Enter your name"
                  value={formData.customerName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="inquiry-field">
                <label htmlFor="email">Email Address *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="example@gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="inquiry-field inquiry-full-width">
                <label htmlFor="phone">Mobile Number *</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter your mobile number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  pattern="[0-9]{10}"
                  title="Please enter a valid 10-digit mobile number"
                />
              </div>

              <div className="inquiry-field inquiry-full-width">
                <label htmlFor="message">Your Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Write your questions or requirements here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="inquiry-form-footer">
              <p>♡ Your details will be shared with this business owner.</p>

              <button
                type="submit"
                className="inquiry-submit-btn"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Inquiry →'}
              </button>
            </div>
          </form>
        </section>

        <div className="inquiry-help-note">
          <span>✦</span>
          <p>
            Supporting women-led businesses starts with one conversation.
          </p>
        </div>
      </main>

      <footer className="inquiry-footer">
        © 2026 Aatmanirbhar Nari · Empowering Women Entrepreneurs
      </footer>
    </div>
  );
}

export default CustomerInquiry;
