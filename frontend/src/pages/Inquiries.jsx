
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

function Inquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [activeReplyId, setActiveReplyId] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [sending, setSending] = useState(false);

  const fetchInquiries = async () => {
    const token = localStorage.getItem('token');

    if (!token) {
      setMessage('Please login first.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(
        'https://aatmanirbhar-nari-ia34.onrender.com/api/inquiry/received',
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
      setMessage('');

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const sendReply = async (id) => {
    if (!replyText.trim()) {
      alert('Please enter your reply.');
      return;
    }

    const token = localStorage.getItem('token');
    setSending(true);

    try {
      const response = await fetch(
        `https://aatmanirbhar-nari-ia34.onrender.com/api/inquiry/${id}/reply`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            reply: replyText
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Reply failed');
      }

      alert('Reply sent successfully!');

      setReplyText('');
      setActiveReplyId(null);

      await fetchInquiries();

    } catch (error) {
      alert(error.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="inquiries-page">

      <section className="inquiries-hero">
        <span className="inquiries-tag">YOUR BUSINESS CONNECTIONS</span>
        <h1>Customer Inquiries</h1>
        <p>
          Connect with customers, answer their questions
          and build lasting business relationships.
        </p>
      </section>

      <main className="container inquiries-main">

        <div className="inquiries-heading">
          <div>
            <h3>Manage Your Inquiries</h3>
            <p>View customer requests and send your replies.</p>
          </div>

          <span className="inquiries-count">
            {inquiries.length} Inquiries
          </span>
        </div>

        {loading ? (
          <div className="inquiries-empty">
            <h5>Loading inquiries...</h5>
          </div>
        ) : message ? (
          <div className="alert alert-danger">{message}</div>
        ) : inquiries.length === 0 ? (
          <div className="inquiries-empty">
            <div className="inquiries-empty-icon">✉</div>
            <h5>No Inquiries Yet</h5>
            <p>
              Customer inquiries will appear here when
              someone contacts your business.
            </p>
          </div>
        ) : (
          <div className="row g-4 mt-2">
            {inquiries.map((item) => (
              <div className="col-md-6" key={item._id}>
                <div className="card inquiry-card h-100">

                  <div className="inquiry-card-header">
                    <div>
                      <span className="inquiry-label">CUSTOMER</span>
                      <h5>{item.customerName}</h5>
                    </div>

                    <span className={
                      `inquiry-status ${
                        item.status === 'Responded'
                          ? 'status-responded'
                          : item.status === 'Closed'
                          ? 'status-closed'
                          : 'status-pending'
                      }`
                    }>
                      {item.status || 'Pending'}
                    </span>
                  </div>

                  <div className="inquiry-details">

                    <p>
                      <strong>Business:</strong>{' '}
                      {item.business?.businessName || 'Business'}
                    </p>

                    <p>
                      <strong>Email:</strong> {item.email}
                    </p>

                    <p>
                      <strong>Phone:</strong> {item.phone}
                    </p>

                    <div className="inquiry-message-box">
                      <strong>Customer Message</strong>
                      <p>{item.message}</p>
                    </div>

                  </div>

                  {item.reply ? (
                    <div className="inquiry-reply-box">
                      <strong>✦ Your Reply</strong>
                      <p>{item.reply}</p>
                    </div>
                  ) : (
                    <div className="inquiry-reply-area">

                      {activeReplyId === item._id ? (
                        <>
                          <label className="form-label">
                            Write Your Reply
                          </label>

                          <textarea
                            className="form-control mb-3"
                            rows="4"
                            placeholder="Enter your reply..."
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                          />

                          <div className="inquiry-actions">
                            <button
                              type="button"
                              className="btn inquiry-send-btn"
                              disabled={sending}
                              onClick={() => sendReply(item._id)}
                            >
                              {sending ? 'Sending...' : 'Send Reply'}
                            </button>

                            <button
                              type="button"
                              className="btn inquiry-cancel-btn"
                              disabled={sending}
                              onClick={() => {
                                setActiveReplyId(null);
                                setReplyText('');
                              }}
                            >
                              Cancel
                            </button>
                          </div>
                        </>
                      ) : (
                        <button
                          type="button"
                          className="btn inquiry-send-btn w-100"
                          onClick={() => {
                            setActiveReplyId(item._id);
                            setReplyText('');
                          }}
                        >
                          Reply to Customer →
                        </button>
                      )}

                    </div>
                  )}

                </div>
              </div>
            ))}
          </div>
        )}

        <div className="inquiries-back">
          <Link to="/dashboard" className="inquiries-back-btn">
            ← Back to Dashboard
          </Link>
        </div>

      </main>
    </div>
  );
}

export default Inquiries;
