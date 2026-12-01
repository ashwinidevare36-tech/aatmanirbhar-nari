
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function CustomerMyInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchInquiries = async () => {
      try {
        const token = localStorage.getItem('token');

        const response = await fetch(
          'https://aatmanirbhar-nari-ia34.onrender.com/api/inquiry/my-inquiries',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load inquiries');
        }

        setInquiries(Array.isArray(data) ? data : []);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchInquiries();
  }, []);

  return (
    <div className="container py-5">
      <h2>My Inquiries</h2>
      <p>Check your sent inquiries and business replies here.</p>

      {loading && <p>Loading inquiries...</p>}

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      {!loading && !error && inquiries.length === 0 && (
        <div className="alert alert-info">
          You have not sent any inquiries yet.
        </div>
      )}

      <div className="row g-3">
        {inquiries.map((inquiry) => (
          <div className="col-md-6" key={inquiry._id}>
            <div className="card p-3 h-100 shadow-sm">
              <h5>
                {inquiry.business?.businessName || 'Business'}
              </h5>

              <p><strong>Your Message:</strong></p>
              <p>{inquiry.message}</p>

              <p>
                <strong>Status:</strong> {inquiry.status}
              </p>

              <hr />

              <p><strong>Business Reply:</strong></p>
              <p>
                {inquiry.reply || 'No reply received yet.'}
              </p>

              <small className="text-muted">
                {inquiry.createdAt
                  ? new Date(inquiry.createdAt).toLocaleDateString()
                  : ''}
              </small>
            </div>
          </div>
        ))}
      </div>

      <Link
        to="/customer-dashboard"
        className="btn btn-primary mt-4"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}

export default CustomerMyInquiries;
