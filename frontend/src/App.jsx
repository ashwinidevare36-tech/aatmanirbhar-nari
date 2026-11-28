
import './App.css';
import { Link } from 'react-router-dom';

function App() {
  const categories = [
    { icon: '🍱', name: 'Tiffin Services', desc: 'Homemade food and snacks' },
    { icon: '🧵', name: 'Tailoring', desc: 'Stitching and fashion design' },
    { icon: '💄', name: 'Beauty Services', desc: 'Beauty and personal care' },
    { icon: '🎨', name: 'Handicrafts', desc: 'Handmade creative products' }
  ];

  return (
    <div>

      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white px-4 shadow-sm">
        <a className="navbar-brand fw-bold brand" href="/">
          Aatmanirbhar Nari
        </a>

        <div className="ms-auto d-flex gap-3 align-items-center">
          <a className="nav-link" href="#home">Home</a>
          <a className="nav-link" href="#categories">Categories</a>
          <a className="nav-link" href="#about">About</a>

          <Link className="nav-link" to="/learning">
            Learning
          </Link>

          <Link className="btn btn-outline-danger" to="/login">
            Login
          </Link>

          <Link className="btn btn-danger" to="/register">
            Join Us
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-7">
              <span className="welcome">
                EMPOWERING WOMEN ENTREPRENEURS
              </span>

              <h1>
                Her Skills. Her Business.<br />
                <span>Her Independence.</span>
              </h1>

              <p>
                Turn your passion into a business. Discover opportunities,
                connect with customers and grow your home-based business
                with Aatmanirbhar Nari.
              </p>

              <Link to="/register" className="btn btn-danger btn-lg me-3">
                Start Your Business
              </Link>

              <a href="#categories" className="btn btn-outline-dark btn-lg">
                Explore Businesses
              </a>
            </div>

            <div className="col-lg-5 text-center mt-4">
              <div className="hero-art">👩🏻‍💼</div>
              <h4>Dream Big. Start Small. Grow Together.</h4>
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
            Find the right services offered by talented women entrepreneurs.
          </p>
        </div>

        <div className="row g-4">
          {categories.map((item) => (
            <div className="col-md-6 col-lg-3" key={item.name}>
              <div className="category-card text-center">

                <div className="category-icon">
                  {item.icon}
                </div>

                <h5>{item.name}</h5>
                <p>{item.desc}</p>

                <a href="#businesses">Explore →</a>

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="why-section py-5" id="about">
        <div className="container text-center">

          <span className="welcome">OUR MISSION</span>

          <h2 className="section-title">
            Empowering Women, Building Futures
          </h2>

          <p className="mx-auto mission-text">
            We help women turn their skills into successful home-based
            businesses through digital visibility, business guidance
            and customer connections.
          </p>

          <div className="row g-4 mt-3">

            <div className="col-md-4">
              <h2>💡</h2>
              <h5>Learn</h5>
              <p>Get guidance to start your business.</p>
            </div>

            <div className="col-md-4">
              <h2>🌐</h2>
              <h5>Connect</h5>
              <p>Reach customers in your local area.</p>
            </div>

            <div className="col-md-4">
              <h2>🚀</h2>
              <h5>Grow</h5>
              <p>Promote your business and grow confidently.</p>
            </div>

          </div>
        </div>
      </section>

      {/* LEARNING SECTION - NEW */}
      <section className="learning-home-section py-5">
        <div className="container text-center">

          <span className="welcome">
            LEARN AND GROW
          </span>

          <h2 className="section-title">
            Learning & Business Guidance
          </h2>

          <p className="mission-text mx-auto">
            Get useful guidance about business ideas, registration,
            marketing, pricing and business growth.
            Learn new skills and take your business forward.
          </p>

          <Link
            to="/learning"
            className="btn btn-danger btn-lg mt-3"
          >
            Explore Learning Resources →
          </Link>

        </div>
      </section>

      {/* JOIN SECTION */}
      <section className="container text-center py-5" id="register">

        <h2 className="section-title">
          Ready to Start Your Journey?
        </h2>

        <p>
          Join our community of women entrepreneurs.
        </p>

        <Link to="/register" className="btn btn-danger btn-lg">
          Join Aatmanirbhar Nari
        </Link>

      </section>

      {/* FOOTER */}
      <footer className="footer text-center">
        <h4>Aatmanirbhar Nari</h4>

        <p>Empowering Women Through Entrepreneurship</p>

        <small>
          © 2026 Aatmanirbhar Nari. All Rights Reserved.
        </small>
      </footer>

    </div>
  );
}

export default App;
