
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

  const dashboardItems = [
    {
      icon: '🏪',
      title: 'My Business',
      description: 'Create and manage your business profile.',
      link: '/business-profile',
      button: 'Manage Business'
    },
    {
      icon: '🛍️',
      title: 'My Products',
      description: 'Add, edit and manage your products.',
      link: '/my-products',
      button: 'Manage Products'
    },
    {
      icon: '💌',
      title: 'Customer Inquiries',
      description: 'View customer messages and send replies.',
      link: '/inquiries',
      button: 'View Inquiries'
    },
    {
      icon: '📦',
      title: 'Orders',
      description: 'Order management feature is coming soon.',
      link: null,
      button: 'Coming Soon'
    }
  ];

  return (
    <div className="entrepreneur-dashboard">

      {/* HEADER */}
      <header className="dashboard-header">
        <Link to="/" className="dashboard-brand">
          🌸 Aatmanirbhar Nari
        </Link>

        <button
          className="dashboard-logout"
          onClick={handleLogout}
        >
          Logout ↗
        </button>
      </header>

      {/* HERO */}
      <section className="dashboard-hero">
        <div className="dashboard-hero-content">
          <span className="dashboard-tag">
            ENTREPRENEUR DASHBOARD
          </span>

          <h1>
            Welcome Back,
            <span> {user.fullName || 'Entrepreneur'}!</span>
          </h1>

          <p>
            Your business journey continues here.
            Manage your business, showcase your products
            and connect with your customers.
          </p>

          <Link
            to="/business-profile"
            className="dashboard-primary-btn"
          >
            Manage My Business →
          </Link>
        </div>

        <div className="dashboard-hero-art">
          <div className="dashboard-art-circle">
            🌷
          </div>
          <span className="dashboard-art-star">✦</span>
          <span className="dashboard-art-heart">♡</span>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="dashboard-main">

        <div className="dashboard-section-heading">
          <div>
            <span>YOUR WORKSPACE</span>
            <h2>Manage Your Business</h2>
            <p>Everything you need to grow your business in one place.</p>
          </div>
        </div>

        <div className="dashboard-grid">
          {dashboardItems.map((item, index) => (
            <div className="dashboard-feature-card" key={item.title}>

              <div className="dashboard-card-top">
                <div className="dashboard-feature-icon">
                  {item.icon}
                </div>

                <span className="dashboard-card-number">
                  0{index + 1}
                </span>
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              {item.link ? (
                <Link
                  to={item.link}
                  className="dashboard-card-btn"
                >
                  {item.button} →
                </Link>
              ) : (
                <button
                  className="dashboard-card-btn dashboard-disabled-btn"
                  disabled
                >
                  {item.button}
                </button>
              )}

            </div>
          ))}
        </div>

        {/* SUPPORT SECTION */}
        <section className="dashboard-support">
          <div className="dashboard-support-icon">💜</div>

          <div>
            <h3>Keep Learning. Keep Growing.</h3>
            <p>
              Explore business guidance, marketing tips and
              useful resources to take your business forward.
            </p>
          </div>

          <Link to="/learning" className="dashboard-learning-btn">
            Explore Learning →
          </Link>
        </section>

        <div className="dashboard-back-home">
          <Link to="/">
            ← Back to Home
          </Link>
        </div>

      </main>

      <footer className="dashboard-footer">
        <p>
          © 2026 Aatmanirbhar Nari | Empowering Women Entrepreneurs
        </p>
      </footer>

    </div>
  );
}

export default Dashboard;
