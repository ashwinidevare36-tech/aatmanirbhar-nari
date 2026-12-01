
import './App.css';
import { Link } from 'react-router-dom';

function App() {
  const categories = [
    {
      name: 'Tiffin Services',
      desc: 'Fresh homemade food, delicious meals and snacks.',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=85'
    },
    {
      name: 'Tailoring',
      desc: 'Beautiful stitching, clothing and fashion designs.',
      image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=700&q=85'
    },
    {
      name: 'Beauty Services',
      desc: 'Professional beauty, makeup and personal care.',
      image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=700&q=85'
    },
    {
      name: 'Handicrafts',
      desc: 'Unique handmade gifts and creative products.',
      image: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=700&q=85'
    }
  ];

  return (
    <div className="aatmanirbhar-home">

      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white px-4 shadow-sm home-navbar">
        <Link className="navbar-brand fw-bold brand" to="/">
          🌸 Aatmanirbhar Nari
        </Link>

        <div className="ms-auto d-flex gap-3 align-items-center flex-wrap">
          <a className="nav-link" href="#home">Home</a>
          <a className="nav-link" href="#categories">Categories</a>
          <a className="nav-link" href="#about">About</a>

          <Link className="nav-link" to="/learning">
            Learning
          </Link>

          <Link className="btn btn-outline-danger rounded-pill px-4" to="/login">
            Login
          </Link>

          <Link className="btn btn-danger rounded-pill px-4" to="/register">
            Join Us
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6 hero-content">
              <span className="welcome">
                EMPOWERING WOMEN ENTREPRENEURS
              </span>

              <h1>
                Her Skills. Her Business.
                <span> Her Independence.</span>
              </h1>

              <p>
                Turn your passion into a business. Discover opportunities,
                showcase your skills, connect with local customers and grow
                your home-based business with Aatmanirbhar Nari.
              </p>

              <div className="mt-4">
                <Link to="/register" className="btn btn-danger btn-lg rounded-pill me-3 mb-2">
                  Start Your Business →
                </Link>

                <a href="#categories" className="btn btn-outline-dark btn-lg rounded-pill mb-2">
                  Explore Businesses
                </a>
              </div>

              <div className="hero-points mt-4">
                <span>✓ Easy to Start</span>
                <span>✓ Learn & Grow</span>
                <span>✓ Reach Customers</span>
              </div>
            </div>

            <div className="col-lg-6 mt-4">
              <div className="hero-image-wrapper">
                <img
                  src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1100&q=85"
                  alt="Women working together on their business"
                  className="hero-image"
                />

                <div className="hero-caption">
                  <h4>Dream Big. Start Small.</h4>
                  <p>Grow Together ❤️</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* BUSINESS CATEGORIES */}
      <section className="container py-5" id="categories">

        <div className="text-center mb-5">
          <span className="welcome">EXPLORE OPPORTUNITIES</span>

          <h2 className="section-title">
            Discover Business Categories
          </h2>

          <p>
            Explore amazing products and services offered by talented women entrepreneurs.
          </p>
        </div>

        <div className="row g-4">
          {categories.map((item) => (
            <div className="col-md-6 col-lg-3" key={item.name}>
              <div className="category-card">

                <div className="category-image-wrapper">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="category-image"
                    loading="lazy"
                  />
                </div>

                <div className="category-card-content text-center">
                  <h5>{item.name}</h5>
                  <p>{item.desc}</p>

                  <a href="#businesses" className="category-link">
                    Explore Businesses →
                  </a>
                </div>

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="why-section py-5" id="about">
        <div className="container">

          <div className="text-center mb-5">
            <span className="welcome">OUR MISSION</span>

            <h2 className="section-title">
              Empowering Women, Building Futures
            </h2>

            <p className="mission-text mx-auto">
              We help women turn their skills into successful home-based
              businesses through digital visibility, business guidance,
              customer connections and learning opportunities.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="mission-card">
                <div className="mission-icon">💡</div>
                <h5>Learn</h5>
                <p>
                  Get useful guidance about business ideas, pricing,
                  registration and marketing.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="mission-card">
                <div className="mission-icon">🌐</div>
                <h5>Connect</h5>
                <p>
                  Discover local customers and showcase your
                  products and services.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="mission-card">
                <div className="mission-icon">🚀</div>
                <h5>Grow</h5>
                <p>
                  Promote your business, improve your skills
                  and grow confidently.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* LEARNING SECTION */}
      <section className="learning-home-section py-5">
        <div className="container">
          <div className="row align-items-center g-4">

            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=85"
                alt="Women learning business skills together"
                className="learning-image"
                loading="lazy"
              />
            </div>

            <div className="col-lg-6 learning-content">
              <span className="welcome">LEARN AND GROW</span>

              <h2 className="section-title">
                Learning & Business Guidance
              </h2>

              <p>
                Get useful guidance about starting a business,
                registration, pricing, cost estimation, digital
                marketing and business growth.
              </p>

              <ul className="learning-list">
                <li>✓ How to Start a Home Business</li>
                <li>✓ Business Registration Basics</li>
                <li>✓ Pricing and Cost Estimation</li>
                <li>✓ Digital Marketing Tips</li>
                <li>✓ Business Growth Strategies</li>
              </ul>

              <Link
                to="/learning"
                className="btn btn-danger btn-lg rounded-pill mt-3"
              >
                Explore Learning Resources →
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* JOIN SECTION */}
      <section className="join-section container text-center py-5" id="register">

        <span className="welcome">YOUR JOURNEY STARTS HERE</span>

        <h2 className="section-title">
          Ready to Start Your Journey?
        </h2>

        <p>
          Join our community and take the first step towards
          becoming an independent woman entrepreneur.
        </p>

        <Link to="/register" className="btn btn-danger btn-lg rounded-pill px-5">
          Join Aatmanirbhar Nari ❤️
        </Link>

      </section>

      {/* FOOTER */}
      <footer className="footer text-center">
        <h4>🌸 Aatmanirbhar Nari</h4>

        <p>Empowering Women Through Entrepreneurship</p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
          <Link to="/learning">Learning</Link>
          <Link to="/login">Login</Link>
        </div>

        <small>
          © 2026 Aatmanirbhar Nari. All Rights Reserved.
        </small>
      </footer>

    </div>
  );
}

export default App;
