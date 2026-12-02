
import { Link } from 'react-router-dom';
import '../App.css';

const learningTopics = [
  {
    id: 'business-ideas',
    number: '01',
    icon: '💡',
    title: 'Business Ideas',
    description: 'Discover simple and profitable business ideas you can start from home.',
    color: 'idea',
    lessons: 'Find your idea'
  },
  {
    id: 'start-business',
    number: '02',
    icon: '🌷',
    title: 'How to Start a Business',
    description: 'Learn the basic steps to plan, prepare and launch your own business.',
    color: 'start',
    lessons: 'Start step by step'
  },
  {
    id: 'registration',
    number: '03',
    icon: '📋',
    title: 'Business Registration',
    description: 'Understand important registrations and government schemes.',
    color: 'registration',
    lessons: 'Know the process'
  },
  {
    id: 'marketing',
    number: '04',
    icon: '📱',
    title: 'Marketing & Promotion',
    description: 'Promote your products and reach more customers online.',
    color: 'marketing',
    lessons: 'Grow your visibility'
  },
  {
    id: 'pricing',
    number: '05',
    icon: '💰',
    title: 'Pricing & Finance',
    description: 'Understand costs, pricing, profit and basic money management.',
    color: 'pricing',
    lessons: 'Manage your money'
  },
  {
    id: 'growth',
    number: '06',
    icon: '🚀',
    title: 'Business Growth',
    description: 'Build customer trust and take your home business to the next level.',
    color: 'growth',
    lessons: 'Take the next step'
  }
];

function Learning() {
  return (
    <div className="learning-page">
      <header className="learning-navbar">
        <Link to="/" className="learning-brand">
          <span className="learning-brand-icon">✿</span>
          Aatmanirbhar Nari
        </Link>

        <div className="learning-nav-links">
          <Link to="/">Home</Link>
          <Link to="/customer-dashboard">Explore Businesses</Link>
          <Link to="/login" className="learning-nav-login">Login</Link>
        </div>
      </header>

      <section className="learning-hero">
        <div className="learning-hero-content">
          <span className="learning-hero-tag">✦ LEARN · BUILD · GROW</span>

          <h1>
            Your Journey to
            <span> Entrepreneurship</span>
            Starts Here.
          </h1>

          <p>
            Every successful business starts with a small idea.
            Learn essential skills, gain confidence and build
            your own business from home.
          </p>

          <div className="learning-hero-buttons">
            <a href="#learning-topics" className="learning-primary-btn">
              Explore Learning Topics →
            </a>
            <Link to="/" className="learning-secondary-btn">
              Back to Home
            </Link>
          </div>

          <div className="learning-hero-note">
            <span>♡</span>
            Small steps today. A stronger business tomorrow.
          </div>
        </div>

        <div className="learning-hero-art">
          <div className="learning-art-circle">
            <span>✿</span>
          </div>
          <div className="learning-art-card">
            <span>✦</span>
            <strong>Dream Big</strong>
            <small>Start Small</small>
          </div>
          <span className="learning-art-star">✧</span>
          <span className="learning-art-heart">♡</span>
        </div>
      </section>

      <main className="learning-main" id="learning-topics">
        <div className="learning-section-heading">
          <span>YOUR LEARNING PATH</span>
          <h2>Learn Skills. Build Your Business.</h2>
          <p>
            Explore these simple guides designed to help you at every
            stage of your entrepreneurial journey.
          </p>
        </div>

        <div className="learning-topic-grid">
          {learningTopics.map((topic) => (
            <article
              className={`learning-topic-card ${topic.color}`}
              key={topic.id}
            >
              <div className="learning-topic-top">
                <div className="learning-topic-icon">{topic.icon}</div>
                <span className="learning-topic-number">{topic.number}</span>
              </div>

              <h3>{topic.title}</h3>
              <p>{topic.description}</p>

              <div className="learning-topic-bottom">
                <span>{topic.lessons}</span>
                <Link to={`/learning/${topic.id}`} aria-label={`Learn about ${topic.title}`}>
                  Explore Guide →
                </Link>
              </div>
            </article>
          ))}
        </div>

        <section className="learning-quote-section">
          <div className="learning-quote-icon">“</div>
          <div>
            <h2>Your skills have value. Your dreams deserve a chance.</h2>
            <p>
              Believe in your idea, take the first step and keep learning.
            </p>
          </div>
          <span className="learning-quote-flower">✿</span>
        </section>

        <section className="learning-cta">
          <span>READY TO BEGIN?</span>
          <h2>Turn Your Passion Into a Business.</h2>
          <p>
            Create your business profile and let more customers discover you.
          </p>
          <Link to="/register">Join Aatmanirbhar Nari →</Link>
        </section>
      </main>

      <footer className="learning-footer">
        <div className="learning-footer-brand">
          <span>✿</span>
          Aatmanirbhar Nari
        </div>
        <p>Empowering women entrepreneurs, one idea at a time.</p>
        <small>© 2026 Aatmanirbhar Nari. All rights reserved.</small>
      </footer>
    </div>
  );
}

export default Learning;
