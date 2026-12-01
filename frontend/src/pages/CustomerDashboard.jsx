
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

function CustomerDashboard() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [businesses, setBusinesses] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // FETCH APPROVED BUSINESSES AND PRODUCTS
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [businessResponse, productResponse] = await Promise.all([
          fetch('https://aatmanirbhar-nari-ia34.onrender.com/api/business/approved'),
          fetch('https://aatmanirbhar-nari-ia34.onrender.com/api/product/all')
        ]);

        const businessData = await businessResponse.json();
        const productData = await productResponse.json();

        if (!businessResponse.ok) {
          throw new Error(
            businessData.message || 'Failed to load businesses'
          );
        }

        if (!productResponse.ok) {
          throw new Error(
            productData.message || 'Failed to load products'
          );
        }

        setBusinesses(Array.isArray(businessData) ? businessData : []);
        setProducts(Array.isArray(productData) ? productData : []);

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // SEARCH AND CATEGORY FILTER
  const filteredBusinesses = businesses.filter((business) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      (business.businessName || '').toLowerCase().includes(searchText) ||
      (business.description || '').toLowerCase().includes(searchText) ||
      (business.ownerName || '').toLowerCase().includes(searchText);

    const matchesCategory =
      category === 'All' || business.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container py-5">

      <h2>Aatmanirbhar Nari</h2>
      <h3>Explore Home Businesses</h3>
      <p>Discover and support women entrepreneurs.</p>

      {/* MY INQUIRIES */}
      <Link to="/my-inquiries" className="btn btn-primary mt-3">
        My Inquiries
      </Link>

      {/* SEARCH AND CATEGORY */}
      <div className="row g-3 my-4">

        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Search businesses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-6">
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Tiffin Service">Tiffin Service</option>
            <option value="Tailoring">Tailoring</option>
            <option value="Beauty Services">Beauty Services</option>
            <option value="Handicrafts">Handicrafts</option>
            <option value="Other">Other</option>
          </select>
        </div>

      </div>

      {/* BUSINESS LIST */}
      <div className="row g-4">

        {loading ? (
          <div className="col-12 text-center">
            <h5>Loading Businesses...</h5>
          </div>

        ) : error ? (
          <div className="col-12">
            <div className="alert alert-danger">{error}</div>
          </div>

        ) : filteredBusinesses.length === 0 ? (
          <div className="col-12">
            <div className="card p-4 text-center">
              <h5>No Businesses Found</h5>
              <p>Try another category or search.</p>
            </div>
          </div>

        ) : (

          filteredBusinesses.map((business) => {

            // MATCH PRODUCTS WITH BUSINESS OWNER
            const businessOwnerId = String(
              business.owner?._id || business.owner || ''
            );

            const businessProducts = products.filter((product) => {
              const productOwnerId = String(
                product.owner?._id || product.owner || ''
              );

              return productOwnerId === businessOwnerId;
            });

            return (
              <div
                className="col-md-6 col-lg-4"
                key={business._id}
              >
                <div className="card p-4 h-100 shadow-sm">

                  <h5>{business.businessName}</h5>

                  <p>
                    <strong>Owner:</strong> {business.ownerName}
                  </p>

                  <p>
                    <strong>Category:</strong> {business.category}
                  </p>

                  <p>
                    <strong>Address:</strong> {business.address}
                  </p>

                  <p>{business.description}</p>

                  <p>
                    <strong>Services:</strong> {business.services}
                  </p>

                  <p>
                    <strong>Availability:</strong> {business.availability}
                  </p>

                  <hr />

                  <h5>Products & Services</h5>

                  {businessProducts.length === 0 ? (
                    <p>No products added yet.</p>
                  ) : (
                    businessProducts.map((product) => (
                      <div
                        className="border rounded p-3 mb-2"
                        key={product._id}
                      >
                        <h6>{product.name}</h6>

                        <p className="mb-1">
                          <strong>Category:</strong> {product.category}
                        </p>

                        <h6 className="text-success">
                          Price: ₹{product.price}
                        </h6>

                        <p className="mb-0">
                          {product.description}
                        </p>
                      </div>
                    ))
                  )}

                  <Link
                    to="/customer-inquiry"
                    state={{
                      businessId: business._id,
                      businessName: business.businessName
                    }}
                    className="btn btn-success mt-auto"
                  >
                    Send Inquiry
                  </Link>

                </div>
              </div>
            );
          })
        )}

      </div>

      <Link to="/" className="btn btn-outline-success mt-4">
        Back to Home
      </Link>

    </div>
  );
}

export default CustomerDashboard;
