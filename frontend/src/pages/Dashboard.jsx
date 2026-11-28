
import { Link, useNavigate } from 'react-router-dom';
import '../App.css';

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="container py-5">

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center flex-wrap mb-5">
        <div>
          <h2>Aatmanirbhar Nari 🌸</h2>
          <h3>Welcome, {user.fullName || 'Entrepreneur'}! 👋</h3>
          <p>Manage your home business from one place.</p>
        </div>

        <button
          className="btn btn-danger"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      {/* DASHBOARD OPTIONS */}
      <div className="row g-4">

        {/* BUSINESS PROFILE */}
        <div className="col-md-6 col-lg-3">
          <div className="card p-4 h-100 shadow-sm">
            <h5>🏪 My Business</h5>
            <p>Create and manage your business profile.</p>

            <Link
              to="/business-profile"
              className="btn btn-success mt-auto"
            >
              Manage Profile
            </Link>
          </div>
        </div>

        {/* PRODUCTS */}
        <div className="col-md-6 col-lg-3">
          <div className="card p-4 h-100 shadow-sm">
            <h5>🛍️ My Products & Services</h5>
            <p>Add and manage your products or services.</p>

            <Link
              to="/my-products"
              className="btn btn-success mt-auto"
            >
              View Products
            </Link>
          </div>
        </div>

        {/* INQUIRIES */}
        <div className="col-md-6 col-lg-3">
          <div className="card p-4 h-100 shadow-sm">
            <h5>💬 Customer Inquiries</h5>
            <p>Check customer messages and reply to requests.</p>

            <Link
              to="/inquiries"
              className="btn btn-success mt-auto"
            >
              View Inquiries
            </Link>
          </div>
        </div>

        {/* ORDERS */}
        <div className="col-md-6 col-lg-3">
          <div className="card p-4 h-100 shadow-sm">
            <h5>📦 Orders</h5>
            <p>Track your customer orders.</p>

            <button
              className="btn btn-success mt-auto"
              disabled
            >
              Coming Soon
            </button>
          </div>
        </div>

      </div>

      {/* BUSINESS SUPPORT */}
      <div className="card p-4 mt-5 shadow-sm">
        <h4>📚 Business Support</h4>
        <p>Explore guidance to grow your home business.</p>

        <ul>
          <li>Pricing Guidance</li>
          <li>Business Registration & Licensing Information</li>
          <li>Cost Estimation</li>
          <li>Marketing Guidance</li>
        </ul>
      </div>

      {/* BACK TO HOME */}
      <div className="mt-4">
        <Link to="/">
          ← Back to Home
        </Link>
      </div>

    </div>
  );
}

export default Dashboard;
