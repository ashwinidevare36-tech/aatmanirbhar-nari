
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import '../App.css';

const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  'https://aatmanirbhar-nari-ia34.onrender.com'
).replace(/\/$/, '');

const categories = [
  { name: 'All', icon: '✨' },
  { name: 'Tiffin Service', icon: '🍱' },
  { name: 'Tailoring', icon: '🧵' },
  { name: 'Beauty Services', icon: '💄' },
  { name: 'Handicrafts', icon: '🎨' },
  { name: 'Other', icon: '🌷' }
];

function getOwnerId(owner) {
  if (!owner) return '';
  if (typeof owner === 'string') return owner;
  return owner._id || owner.id || '';
}

function getBusinessId(business) {
  return business?._id || business?.id || '';
}

function CustomerDashboard() {
  const [searchParams] = useSearchParams();

  const requestedCategory = searchParams.get('category') || 'All';

  const [businesses, setBusinesses] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(
    categories.some((item) => item.name.toLowerCase() === requestedCategory.toLowerCase())
      ? categories.find((item) => item.name.toLowerCase() === requestedCategory.toLowerCase()).name
      : 'All'
  );

  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadMarketplace = async () => {
      setLoading(true);
      setError('');

      try {
        const [businessResponse, productResponse] = await Promise.all([
          fetch(`${API_BASE_URL}/api/business/approved`),
          fetch(`${API_BASE_URL}/api/product/all`)
        ]);

        if (!businessResponse.ok) {
          throw new Error('Could not load approved businesses. Please try again.');
        }

        const businessData = await businessResponse.json();

        let productData = [];
        if (productResponse.ok) {
          productData = await productResponse.json();
        }

        const businessList = Array.isArray(businessData)
          ? businessData
          : businessData.businesses || businessData.data || [];

        const productList = Array.isArray(productData)
          ? productData
          : productData.products || productData.data || [];

        if (isMounted) {
          setBusinesses(businessList);
          setProducts(productList);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Something went wrong while loading the marketplace.');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadMarketplace();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredBusinesses = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return businesses.filter((business) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        (business.category || '').toLowerCase() === selectedCategory.toLowerCase();

      const searchableText = [
        business.businessName,
        business.ownerName,
        business.category,
        business.address,
        business.description,
        business.services
      ].filter(Boolean).join(' ').toLowerCase();

      return matchesCategory && (!search || searchableText.includes(search));
    });
  }, [businesses, selectedCategory, searchTerm]);

  const getBusinessProducts = (business) => {
    const businessOwnerId = getOwnerId(business.owner);

    return products.filter((product) => {
      const productOwnerId = getOwnerId(product.owner);
      return businessOwnerId && productOwnerId &&
        businessOwnerId.toString() === productOwnerId.toString();
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  return (
    <div className="marketplace-page">

      {/* NAVBAR */}
      <nav className="marketplace-navbar">
        <Link to="/" className="marketplace-brand">
          ✿ Aatmanirbhar Nari
        </Link>

        <div className="marketplace-nav-links">
          <Link to="/">Home</Link>
          <Link to="/my-inquiries">My Inquiries</Link>
          <button type="button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="marketplace-hero">
        <div className="marketplace-hero-content">
          <span className="marketplace-eyebrow">
            DISCOVER • CONNECT • SUPPORT
          </span>

          <h1>
            Discover Amazing
            <span> Women-Led Businesses</span>
          </h1>

          <p>
            Find homemade products, creative services and talented women
            entrepreneurs in your community.
          </p>

          <a href="#business-list" className="marketplace-hero-button">
            Explore Businesses ↓
          </a>
        </div>

        <div className="marketplace-hero-art" aria-hidden="true">
          <div className="marketplace-art-circle">🌷</div>
          <span className="marketplace-art-star">✦</span>
          <span className="marketplace-art-heart">♡</span>
        </div>
      </section>

      {/* MARKETPLACE CONTENT */}
      <main className="marketplace-main" id="business-list">

        <div className="marketplace-heading">
          <span className="marketplace-section-tag">FIND WHAT YOU NEED</span>
          <h2>Explore Local Businesses</h2>
          <p>Discover products and services created with passion.</p>
        </div>

        <div className="marketplace-summary">
          <div className="marketplace-summary-icon">🏡</div>
          <div>
            <strong>{businesses.length}</strong>
            <span>Approved Businesses</span>
          </div>
        </div>

        {/* SEARCH */}
        <div className="marketplace-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search business, service or location..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
          {searchTerm && (
            <button type="button" onClick={() => setSearchTerm('')}>
              Clear
            </button>
          )}
        </div>

        {/* CATEGORY FILTERS */}
        <div className="marketplace-category-list">
          {categories.map((category) => (
            <button
              type="button"
              key={category.name}
              className={
                selectedCategory === category.name
                  ? 'marketplace-category active'
                  : 'marketplace-category'
              }
              onClick={() => setSelectedCategory(category.name)}
            >
              <span>{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>

        {/* BUSINESS RESULTS */}
        <section className="marketplace-results">

          <div className="marketplace-results-heading">
            <div>
              <span className="marketplace-section-tag">OUR COMMUNITY</span>
              <h2>Featured Businesses</h2>
            </div>

            <span className="marketplace-result-count">
              {filteredBusinesses.length} results
            </span>
          </div>

          {loading && (
            <div className="marketplace-message">
              <div className="marketplace-spinner"></div>
              <p>Loading amazing businesses...</p>
            </div>
          )}

          {!loading && error && (
            <div className="marketplace-empty">
              <div className="marketplace-empty-icon">⚠️</div>
              <h3>Unable to load businesses</h3>
              <p>{error}</p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="marketplace-clear-button"
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && filteredBusinesses.length === 0 && (
            <div className="marketplace-empty">
              <div className="marketplace-empty-icon">🔍</div>
              <h3>No businesses found</h3>
              <p>
                Try another keyword or select a different category.
              </p>
              <button
                type="button"
                className="marketplace-clear-button"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                }}
              >
                Clear Filters
              </button>
            </div>
          )}

          {!loading && !error && filteredBusinesses.length > 0 && (
            <div className="marketplace-business-grid">
              {filteredBusinesses.map((business) => {
                const businessId = getBusinessId(business);
                const businessProducts = getBusinessProducts(business);

                return (
                  <article className="marketplace-business-card" key={businessId}>
                    <div className="marketplace-card-top">
                      <span className="marketplace-business-category">
                        {categories.find(
                          (item) => item.name.toLowerCase() ===
                            (business.category || '').toLowerCase()
                        )?.icon || '🌷'}{' '}
                        {business.category || 'Local Business'}
                      </span>
                      <span className="marketplace-approved">✓ Approved</span>
                    </div>

                    <div className="marketplace-card-body">
                      <h3>{business.businessName || 'Home Business'}</h3>

                      <p className="marketplace-owner">
                        By {business.ownerName || 'Women Entrepreneur'}
                      </p>

                      {business.address && (
                        <p className="marketplace-detail">
                          <span>📍</span> {business.address}
                        </p>
                      )}

                      {business.description && (
                        <p className="marketplace-description">
                          {business.description}
                        </p>
                      )}

                      {business.services && (
                        <div className="marketplace-services">
                          <strong>Services:</strong>
                          <p>{business.services}</p>
                        </div>
                      )}

                      {business.availability && (
                        <p className="marketplace-detail">
                          <span>🕒</span> {business.availability}
                        </p>
                      )}

                      {businessProducts.length > 0 && (
                        <div className="marketplace-products">
                          <strong>Products</strong>

                          {businessProducts.map((product) => (
                            <div className="marketplace-product" key={product._id}>
                              <div>
                                <span>{product.name}</span>
                                {product.description && (
                                  <small>{product.description}</small>
                                )}
                              </div>
                              <strong>₹{product.price}</strong>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="marketplace-card-footer">
                      <Link
                        to="/customer-inquiry"
                        state={{
                          businessId,
                          businessName: business.businessName
                        }}
                        className="marketplace-inquiry-button"
                      >
                        Send Inquiry →
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* SUPPORT BANNER */}
      <section className="marketplace-support">
        <div>
          <span>♡ SUPPORT WOMEN ENTREPRENEURS</span>
          <h2>Every purchase supports someone's dream.</h2>
          <p>
            Explore, connect and support local women-led businesses.
          </p>
        </div>
        <div className="marketplace-support-flower">🌸</div>
      </section>

      {/* FOOTER */}
      <footer className="marketplace-footer">
        <Link to="/" className="marketplace-brand">
          ✿ Aatmanirbhar Nari
        </Link>
        <p>Empowering Women Entrepreneurs</p>
        <small>© 2026 Aatmanirbhar Nari. All Rights Reserved.</small>
      </footer>

    </div>
  );
}

export default CustomerDashboard;
