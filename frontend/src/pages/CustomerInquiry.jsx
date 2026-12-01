
import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import '../App.css';

function CustomerInquiry() {
  const navigate = useNavigate();
  const location = useLocation();

  const businessId = location.state?.businessId;
  const businessName = location.state?.businessName;

  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    phone: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token');

    if (!token) {
      alert('Please login first!');
      navigate('/login');
      return;
    }

    if (!businessId) {
      alert('Business information not found. Please select a business again.');
      navigate('/customer-dashboard');
      return;
    }

    try {
      setLoading(true);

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

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Inquiry submission failed');
      }

      alert('Your inquiry has been submitted successfully!');

      setFormData({
        customerName: '',
        email: '',
        phone: '',
        message: ''
      });

      navigate('/customer-dashboard');

    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">

      <div
        className="card shadow p-4 mx-auto"
        style={{ maxWidth: '650px' }}
      >

        <h2 className="text-center mb-2">
          Send an Inquiry
        </h2>

        <p className="text-center">
          Contact a woman entrepreneur about her business.
        </p>

        {businessName && (
          <div className="alert alert-success">
            <strong>Business:</strong> {businessName}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <label className="form-label">
            Customer Name
          </label>

          <input
            className="form-control mb-3"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            required
          />

          <label className="form-label">
            Email Address
          </label>

          <input
            className="form-control mb-3"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label className="form-label">
            Phone Number
          </label>

          <input
            className="form-control mb-3"
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <label className="form-label">
            Inquiry Message
          </label>

          <textarea
            className="form-control mb-4"
            rows="4"
            name="message"
            placeholder="Write your question or service request..."
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="btn btn-success w-100"
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Submit Inquiry'}
          </button>

        </form>

        <Link
          to="/customer-dashboard"
          className="text-center mt-3"
        >
          Back to Customer Dashboard
        </Link>

      </div>
    </div>
  );
}

export default CustomerInquiry;
