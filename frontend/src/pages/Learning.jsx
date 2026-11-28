
import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

function Learning() {
  const sections = [
    {
      icon: '💡',
      title: 'Business Ideas',
      description: 'Explore different home-based business opportunities.',
      path: '/learning/business-ideas'
    },
    {
      icon: '🚀',
      title: 'How to Start a Business',
      description: 'Learn step-by-step how to start your own business.',
      path: '/learning/start-business'
    },
    {
      icon: '📋',
      title: 'Registration & License Guidance',
      description: 'Understand business registration and licenses.',
      path: '/learning/registration'
    },
    {
      icon: '📱',
      title: 'Marketing Tips',
      description: 'Learn how to promote your business online and offline.',
      path: '/learning/marketing'
    },
    {
      icon: '💰',
      title: 'Pricing Guide',
      description: 'Learn how to calculate costs and set product prices.',
      path: '/learning/pricing'
    },
    {
      icon: '📈',
      title: 'Business Growth Tips',
      description: 'Learn how to attract customers and grow your business.',
      path: '/learning/business-growth'
    }
  ];

  return (
    <div className="learning-page">
      <div className="container">

        <div className="text-center mb-5">
          <h1 className="learning-heading">
            Learning & Business Guidance
          </h1>

          <p className="learning-subtitle">
            Learn new skills and grow your home-based business with confidence.
          </p>

          <Link to="/" className="btn btn-outline-danger mt-3">
            Back to Home
          </Link>
        </div>

        <div className="row g-4">
          {sections.map((item) => (
            <div className="col-md-6 col-lg-4" key={item.title}>
              <div className="learning-card">

                <div className="learning-icon">
                  {item.icon}
                </div>

                <h4 className="learning-title mt-3">
                  {item.title}
                </h4>

                <p className="learning-description mt-3">
                  {item.description}
                </p>

                <Link
                  to={item.path}
                  className="btn btn-outline-danger mt-2"
                >
                  View Details →
                </Link>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Learning;
