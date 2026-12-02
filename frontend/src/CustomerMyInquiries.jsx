
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './App.css';

function CustomerMyInquiries() {
  const navigate = useNavigate();

  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadInquiries = async () => {
    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/login');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        'https://aatmanirbhar-nari-ia34.onrender.com/api/inquiry/my-inquiries',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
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
        throw new Error(data.message || 'Unable to load inquiries.');
      }

      setInquiries(
        Array.isArray(data)
          ? data
          : data.inquiries || []
      );
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInquiries();
  }, []);

  const getBusinessName = (inquiry) => {
    if (inquiry.business && typeof inquiry.business === 'object') {
      return inquiry.business.businessName || 'Business';
    }

    return 'Business';
  };

  const getStatusClass = (status) => {
    const value = (status || 'Pending').toLowerCase();

    if (value === 'responded') return 'my-inquiry-responded';
    if (value === 'closed') return 'my-inquiry-closed';

    return 'my-inquiry-pending';
  };

  const formatDate = (date) => {
    if (!date) return 'Date unavailable';

    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="my-inquiries-page">
      <header className="my-inquiries-navbar">
        <Link to="/customer-dashboard" className="my-inquiries-brand">
          <span>✿</span>
          Aatmanirbhar Nari
        </Link>

        <Link to="/customer-dashboard" className="my-inquiries-back">
          ← Back to Businesses
        </Link>
      </header>

      <section className="my-inquiries-hero">
        <span className="my-inquiries-tag">♡ YOUR CONNECTIONS</span>
        <h1>My Inquiries</h1>
        <p>
          Keep track of your messages and replies from women entrepreneurs.
        </p>

        <div className="my-inquiries-count">
          <strong>{inquiries.length}</strong>
          <span>Total Inquiries</span>
        </div>
      </section>

      <main className="my-inquiries-main">
        <div className="my-inquiries-heading">
          <div>
            <span>YOUR ACTIVITY</span>
            <h2>Inquiry History</h2>
          </div>

          <button
            className="my-inquiries-refresh"
            onClick={loadInquiries}
            disabled={loading}
          >
            ↻ Refresh
          </button>
        </div>

        {error && (
          <div className="my-inquiries-error">
            ⚠ {error}
          </div>
        )}

        {loading ? (
          <div className="my-inquiries-loading">
            <div className="my-inquiries-spinner"></div>
            <p>Loading your inquiries...</p>
          </div>
        ) : inquiries.length === 0 ? (
          <div className="my-inquiries-empty">
            <div className="my-inquiries-empty-icon">♡</div>
            <h2>No inquiries yet</h2>
            <p>
              When you contact a business, your messages will appear here.
            </p>
            <Link to="/customer-dashboard">
              Explore Businesses →
            </Link>
          </div>
        ) : (
          <div className="my-inquiries-list">
            {inquiries.map((inquiry) => (
              <article className="my-inquiry-card" key={inquiry._id}>
                <div className="my-inquiry-top">
                  <div className="my-inquiry-business">
                    <div className="my-inquiry-business-icon">✿</div>
                    <div>
                      <span>BUSINESS</span>
                      <h3>{getBusinessName(inquiry)}</h3>
                    </div>
                  </div>

                  <span className={getStatusClass(inquiry.status)}>
                    {inquiry.status || 'Pending'}
                  </span>
                </div>

                <div className="my-inquiry-date">
                  <span>▣</span>
                  Sent on {formatDate(inquiry.createdAt)}
                </div>

                <div className="my-inquiry-message">
                  <span>YOUR MESSAGE</span>
                  <p>{inquiry.message}</p>
                </div>

                {inquiry.reply ? (
                  <div className="my-inquiry-reply">
                    <div className="my-inquiry-reply-heading">
                      <span>✦</span>
                      <strong>Business Owner's Reply</strong>
                    </div>
                    <p>{inquiry.reply}</p>
                  </div>
                ) : (
                  <div className="my-inquiry-waiting">
                    <span>◷</span>
                    Waiting for the business owner to reply.
                  </div>
                )}
              </article>
            ))}
          </div>
        )}

        <div className="my-inquiries-bottom">
          <span>♡</span>
          <p>Every inquiry is a step towards supporting a woman-led business.</p>
        </div>
      </main>

      <footer className="my-inquiries-footer">
        © 2026 Aatmanirbhar Nari · Empowering Women Entrepreneurs
      </footer>
    </div>
  );
}

export default CustomerMyInquiries;
