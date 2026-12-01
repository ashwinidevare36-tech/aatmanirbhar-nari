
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
    <div className="container py-5">

      <h2>Customer Inquiries</h2>
      <p>Manage customer questions and service requests.</p>

      {loading ? (
        <p>Loading inquiries...</p>
      ) : message ? (
        <div className="alert alert-danger">{message}</div>
      ) : inquiries.length === 0 ? (
        <div className="card p-4 mt-4">
          <h5>No Inquiries Yet</h5>
          <p>Customer inquiries will appear here.</p>
        </div>
      ) : (
        <div className="row g-3 mt-2">
          {inquiries.map((item) => (
            <div className="col-md-6" key={item._id}>
              <div className="card p-4 h-100">

                <h5>{item.customerName}</h5>

                <p>
                  <strong>Business:</strong>{' '}
                  {item.business?.businessName || 'Business'}
                </p>

                <p><strong>Email:</strong> {item.email}</p>
                <p><strong>Phone:</strong> {item.phone}</p>
                <p><strong>Message:</strong> {item.message}</p>

                <p>
                  <strong>Status:</strong> {item.status || 'Pending'}
                </p>

                {item.reply ? (
                  <p>
                    <strong>Your Reply:</strong> {item.reply}
                  </p>
                ) : (
                  <>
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

                        <button
                          type="button"
                          className="btn btn-success"
                          disabled={sending}
                          onClick={() => sendReply(item._id)}
                        >
                          {sending ? 'Sending...' : 'Send Reply'}
                        </button>

                        <button
                          type="button"
                          className="btn btn-secondary mt-2"
                          onClick={() => {
                            setActiveReplyId(null);
                            setReplyText('');
                          }}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-success"
                        onClick={() => {
                          setActiveReplyId(item._id);
                          setReplyText('');
                        }}
                      >
                        Reply to Customer
                      </button>
                    )}
                  </>
                )}

              </div>
            </div>
          ))}
        </div>
      )}

      <Link to="/dashboard" className="btn btn-outline-success mt-4">
        Back to Dashboard
      </Link>

    </div>
  );
}

export default Inquiries;
