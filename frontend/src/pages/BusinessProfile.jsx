
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

function BusinessProfile() {
  const [formData, setFormData] = useState({
    businessName: '',
    ownerName: '',
    category: '',
    phone: '',
    address: '',
    description: '',
    services: '',
    availability: ''
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Load Existing Business Profile
  useEffect(() => {
    const fetchBusiness = async () => {
      const token = localStorage.getItem('token');

      if (!token) {
        setMessage('Please login first.');
        return;
      }

      try {
        const response = await fetch(
          'https://aatmanirbhar-nari-ia34.onrender.com/api/business/my-business',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          setMessage(data.message || 'Unable to load profile');
          return;
        }

        if (data.length > 0) {
          setFormData({
            businessName: data[0].businessName || '',
            ownerName: data[0].ownerName || '',
            category: data[0].category || '',
            phone: data[0].phone || '',
            address: data[0].address || '',
            description: data[0].description || '',
            services: data[0].services || '',
            availability: data[0].availability || ''
          });
        }

      } catch (error) {
        setMessage('Backend connection failed.');
      }
    };

    fetchBusiness();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Save Business Profile to MongoDB
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage('');

    const token = localStorage.getItem('token');

    if (!token) {
      setMessage('Please login first.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(
        'https://aatmanirbhar-nari-ia34.onrender.com/api/business',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Profile save failed');
      }

      setMessage('Business Profile Saved Successfully!');

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">

      <h2 className="text-center mb-2">
        Create Your Business Profile
      </h2>

      <p className="text-center mb-4">
        Share your home business with customers.
      </p>

      {message && (
        <div className="alert alert-info">
          {message}
        </div>
      )}

      <form className="card p-4 shadow" onSubmit={handleSubmit}>

        <label className="form-label">Business Name</label>
        <input
          className="form-control mb-3"
          name="businessName"
          value={formData.businessName}
          onChange={handleChange}
          required
        />

        <label className="form-label">Owner Name</label>
        <input
          className="form-control mb-3"
          name="ownerName"
          value={formData.ownerName}
          onChange={handleChange}
          required
        />

        <label className="form-label">Business Category</label>
        <select
          className="form-select mb-3"
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          <option value="Tiffin Service">Tiffin Service</option>
          <option value="Tailoring">Tailoring</option>
          <option value="Beauty Services">Beauty Services</option>
          <option value="Handicrafts">Handicrafts</option>
          <option value="Other">Other</option>
        </select>

        <label className="form-label">Mobile Number</label>
        <input
          className="form-control mb-3"
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <label className="form-label">Business Address</label>
        <textarea
          className="form-control mb-3"
          name="address"
          value={formData.address}
          onChange={handleChange}
          required
        />

        <label className="form-label">Business Description</label>
        <textarea
          className="form-control mb-3"
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <label className="form-label">Products / Services</label>
        <textarea
          className="form-control mb-3"
          name="services"
          value={formData.services}
          onChange={handleChange}
          required
        />

        <label className="form-label">Availability</label>
        <select
          className="form-select mb-4"
          name="availability"
          value={formData.availability}
          onChange={handleChange}
          required
        >
          <option value="">Select Availability</option>
          <option value="Full Time">Full Time</option>
          <option value="Part Time">Part Time</option>
          <option value="Weekends">Weekends Only</option>
        </select>

        <button
          type="submit"
          className="btn btn-success"
          disabled={loading}
        >
          {loading ? 'Saving...' : 'Save Business Profile'}
        </button>

        <Link to="/dashboard" className="text-center mt-3">
          Back to Dashboard
        </Link>

      </form>
    </div>
  );
}

export default BusinessProfile;
