
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const API = 'https://aatmanirbhar-nari-ia34.onrender.com';

function AdminDashboard() {
  const navigate = useNavigate();

  const [businesses, setBusinesses] = useState([]);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState('businesses');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [roleFilter, setRoleFilter] = useState('All');

  const token = localStorage.getItem('token');

  const authHeaders = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`
  };

  const readResponse = async (response) => {
    const text = await response.text();
    let data = {};

    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      throw new Error('Server response is not valid. Please try again.');
    }

    if (!response.ok) {
      throw new Error(data.message || data.error || 'Something went wrong.');
    }

    return data;
  };

  const loadDashboard = async () => {
    if (!token) {
      navigate('/login');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const [businessResponse, productResponse, userResponse] =
        await Promise.all([
          fetch(`${API}/api/business/admin/all`, {
            headers: authHeaders
          }),
          fetch(`${API}/api/product/admin/all`, {
            headers: authHeaders
          }),
          fetch(`${API}/api/admin/users`, {
            headers: authHeaders
          })
        ]);

      const [businessData, productData, userData] = await Promise.all([
        readResponse(businessResponse),
        readResponse(productResponse),
        readResponse(userResponse)
      ]);

      setBusinesses(
        Array.isArray(businessData)
          ? businessData
          : businessData.businesses || []
      );

      setProducts(
        Array.isArray(productData)
          ? productData
          : productData.products || []
      );

      setUsers(
        Array.isArray(userData)
          ? userData
          : userData.users || []
      );
    } catch (error) {
      setMessage(error.message || 'Unable to load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const updateBusinessStatus = async (id, approvalStatus) => {
    const action = approvalStatus.toLowerCase();

    if (
      !window.confirm(
        `Are you sure you want to ${action} this business?`
      )
    ) return;

    try {
      const response = await fetch(
        `${API}/api/business/admin/${id}/status`,
        {
          method: 'PATCH',
          headers: authHeaders,
          body: JSON.stringify({ approvalStatus })
        }
      );

      await readResponse(response);
      setMessage(`Business ${action}ed successfully.`);
      await loadDashboard();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      const response = await fetch(
        `${API}/api/product/admin/${id}`,
        {
          method: 'DELETE',
          headers: authHeaders
        }
      );

      await readResponse(response);
      setProducts((previous) =>
        previous.filter((product) => product._id !== id)
      );
      setMessage('Product deleted successfully.');
    } catch (error) {
      setMessage(error.message);
    }
  };

  const deleteUser = async (id) => {
    if (
      !window.confirm(
        'Are you sure you want to delete this user? This action cannot be undone.'
      )
    ) return;

    try {
      const response = await fetch(
        `${API}/api/admin/users/${id}`,
        {
          method: 'DELETE',
          headers: authHeaders
        }
      );

      await readResponse(response);
      setUsers((previous) =>
        previous.filter((user) => user._id !== id)
      );
      setMessage('User deleted successfully.');
    } catch (error) {
      setMessage(error.message);
    }
  };

  const filteredBusinesses = useMemo(() => {
    return businesses.filter((business) => {
      const text = [
        business.businessName,
        business.ownerName,
        business.category,
        business.address
      ].join(' ').toLowerCase();

      const matchesSearch = text.includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === 'All' ||
        (business.approvalStatus || 'Pending') === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [businesses, search, statusFilter]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const text = [
        product.name,
        product.category,
        product.description
      ].join(' ').toLowerCase();

      return text.includes(search.toLowerCase());
    });
  }, [products, search]);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const text = [
        user.fullName,
        user.email,
        user.phone,
        user.role
      ].join(' ').toLowerCase();

      const matchesSearch = text.includes(search.toLowerCase());
      const matchesRole =
        roleFilter === 'All' || user.role === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [users, search, roleFilter]);

  const downloadCSV = () => {
    const rows = [
      ['Business Name', 'Owner', 'Category', 'Phone', 'Address', 'Status'],
      ...businesses.map((business) => [
        business.businessName,
        business.ownerName,
        business.category,
        business.phone,
        business.address,
        business.approvalStatus
      ])
    ];

    const csv = rows
      .map((row) =>
        row.map((value) =>
          `"${String(value ?? '').replace(/"/g, '""')}"`
        ).join(',')
      )
      .join('\n');

    const blob = new Blob(['\uFEFF' + csv], {
      type: 'text/csv;charset=utf-8;'
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'aatmanirbhar-nari-business-report.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const printReport = () => {
    window.print();
  };

  const getOwnerName = (product) => {
    if (product.owner && typeof product.owner === 'object') {
      return product.owner.fullName || product.owner.name || 'Business Owner';
    }
    return 'Business Owner';
  };

  const getStatusClass = (status) => {
    const value = (status || 'Pending').toLowerCase();
    if (value === 'approved') return 'admin-status-approved';
    if (value === 'rejected') return 'admin-status-rejected';
    return 'admin-status-pending';
  };

  return (
    <div className="admin-dashboard-page">
      <header className="admin-topbar">
        <div className="admin-brand">
          <div className="admin-brand-icon">✿</div>
          <div>
            <h2>Aatmanirbhar Nari</h2>
            <span>ADMIN CONTROL CENTER</span>
          </div>
        </div>

        <div className="admin-top-actions">
          <button className="admin-refresh-btn" onClick={loadDashboard}>
            ↻ Refresh
          </button>
          <button className="admin-logout-btn" onClick={logout}>
            Logout ↗
          </button>
        </div>
      </header>

      <section className="admin-hero">
        <div className="admin-hero-content">
          <span className="admin-eyebrow">✦ ADMINISTRATOR PANEL</span>
          <h1>Welcome, Admin!</h1>
          <p>
            Manage businesses, products and members from one
            beautiful workspace.
          </p>

          <div className="admin-hero-actions">
            <button onClick={downloadCSV}>↓ Download Business Report</button>
            <button className="admin-print-btn" onClick={printReport}>
              Print / Save PDF
            </button>
          </div>
        </div>

        <div className="admin-hero-decoration">
          <div className="admin-decoration-circle">✿</div>
          <span>✦</span>
          <span>♡</span>
        </div>
      </section>

      <main className="admin-main">
        {message && (
          <div className="admin-message">
            <span>{message}</span>
            <button onClick={() => setMessage('')}>×</button>
          </div>
        )}

        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <div className="admin-stat-icon purple">▣</div>
            <div>
              <span>Total Businesses</span>
              <h2>{businesses.length}</h2>
              <small>Registered business profiles</small>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon gold">◇</div>
            <div>
              <span>Total Products</span>
              <h2>{products.length}</h2>
              <small>Products listed on portal</small>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon pink">♙</div>
            <div>
              <span>Total Users</span>
              <h2>{users.length}</h2>
              <small>Registered portal members</small>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon green">✓</div>
            <div>
              <span>Approved Businesses</span>
              <h2>
                {businesses.filter(
                  (business) => business.approvalStatus === 'Approved'
                ).length}
              </h2>
              <small>Ready for customers</small>
            </div>
          </div>
        </div>

        <section className="admin-workspace">
          <div className="admin-workspace-heading">
            <div>
              <span className="admin-section-tag">MANAGE YOUR PORTAL</span>
              <h2>Management Workspace</h2>
              <p>Review and manage all portal activities.</p>
            </div>
          </div>

          <div className="admin-tabs">
            <button
              className={activeTab === 'businesses' ? 'active' : ''}
              onClick={() => {
                setActiveTab('businesses');
                setSearch('');
              }}
            >
              ♧ Businesses ({businesses.length})
            </button>

            <button
              className={activeTab === 'products' ? 'active' : ''}
              onClick={() => {
                setActiveTab('products');
                setSearch('');
              }}
            >
              ◇ Products ({products.length})
            </button>

            <button
              className={activeTab === 'users' ? 'active' : ''}
              onClick={() => {
                setActiveTab('users');
                setSearch('');
              }}
            >
              ♙ Users ({users.length})
            </button>
          </div>

          <div className="admin-filter-row">
            <div className="admin-search">
              <span>⌕</span>
              <input
                type="text"
                placeholder={
                  activeTab === 'businesses'
                    ? 'Search business, owner, category...'
                    : activeTab === 'products'
                    ? 'Search products...'
                    : 'Search name, email or role...'
                }
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            {activeTab === 'businesses' && (
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            )}

            {activeTab === 'users' && (
              <select
                value={roleFilter}
                onChange={(event) => setRoleFilter(event.target.value)}
              >
                <option value="All">All Roles</option>
                <option value="entrepreneur">Entrepreneur</option>
                <option value="customer">Customer</option>
                <option value="admin">Admin</option>
              </select>
            )}
          </div>

          {loading ? (
            <div className="admin-loading">
              <div className="admin-loader"></div>
              <p>Loading your dashboard...</p>
            </div>
          ) : (
            <>
              {activeTab === 'businesses' && (
                <div className="admin-record-list">
                  {filteredBusinesses.length === 0 ? (
                    <div className="admin-empty">
                      <span>♧</span>
                      <h3>No businesses found</h3>
                      <p>Try changing your search or status filter.</p>
                    </div>
                  ) : (
                    filteredBusinesses.map((business) => (
                      <article className="admin-record-card" key={business._id}>
                        <div className="admin-record-icon">✿</div>
                        <div className="admin-record-content">
                          <div className="admin-record-title-row">
                            <h3>{business.businessName || 'Unnamed Business'}</h3>
                            <span className={getStatusClass(business.approvalStatus)}>
                              {business.approvalStatus || 'Pending'}
                            </span>
                          </div>

                          <p className="admin-record-owner">
                            Owner: {business.ownerName || 'Not provided'}
                          </p>

                          <div className="admin-record-meta">
                            <span>▣ {business.category || 'Other'}</span>
                            <span>☎ {business.phone || 'No phone'}</span>
                            <span>⌖ {business.address || 'No address'}</span>
                          </div>

                          {business.description && (
                            <p className="admin-record-description">
                              {business.description}
                            </p>
                          )}

                          <div className="admin-record-actions">
                            <button
                              className="admin-approve-btn"
                              onClick={() =>
                                updateBusinessStatus(business._id, 'Approved')
                              }
                            >
                              ✓ Approve
                            </button>

                            <button
                              className="admin-reject-btn"
                              onClick={() =>
                                updateBusinessStatus(business._id, 'Rejected')
                              }
                            >
                              ✕ Reject
                            </button>

                            <button
                              className="admin-pending-btn"
                              onClick={() =>
                                updateBusinessStatus(business._id, 'Pending')
                              }
                            >
                              ↻ Reset Pending
                            </button>
                          </div>
                        </div>
                      </article>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'products' && (
                <div className="admin-record-list">
                  {filteredProducts.length === 0 ? (
                    <div className="admin-empty">
                      <span>◇</span>
                      <h3>No products found</h3>
                      <p>Products added by entrepreneurs will appear here.</p>
                    </div>
                  ) : (
                    filteredProducts.map((product) => (
                      <article className="admin-record-card" key={product._id}>
                        <div className="admin-record-icon product-icon">◇</div>
                        <div className="admin-record-content">
                          <div className="admin-record-title-row">
                            <h3>{product.name || 'Unnamed Product'}</h3>
                            <strong className="admin-product-price">
                              ₹{product.price ?? 0}
                            </strong>
                          </div>

                          <p className="admin-record-owner">
                            Added by: {getOwnerName(product)}
                          </p>

                          <div className="admin-record-meta">
                            <span>▣ {product.category || 'Other'}</span>
                          </div>

                          {product.description && (
                            <p className="admin-record-description">
                              {product.description}
                            </p>
                          )}

                          <div className="admin-record-actions">
                            <button
                              className="admin-delete-btn"
                              onClick={() => deleteProduct(product._id)}
                            >
                              ♲ Delete Product
                            </button>
                          </div>
                        </div>
                      </article>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'users' && (
                <div className="admin-record-list">
                  {filteredUsers.length === 0 ? (
                    <div className="admin-empty">
                      <span>♙</span>
                      <h3>No users found</h3>
                      <p>Try changing your search or role filter.</p>
                    </div>
                  ) : (
                    filteredUsers.map((user) => (
                      <article className="admin-record-card" key={user._id}>
                        <div className="admin-record-icon user-icon">♙</div>
                        <div className="admin-record-content">
                          <div className="admin-record-title-row">
                            <h3>{user.fullName || 'Unnamed User'}</h3>
                            <span className="admin-user-role">
                              {user.role || 'user'}
                            </span>
                          </div>

                          <div className="admin-record-meta">
                            <span>✉ {user.email || 'No email'}</span>
                            <span>☎ {user.phone || 'No phone'}</span>
                          </div>

                          <div className="admin-record-actions">
                            {user.role !== 'admin' && (
                              <button
                                className="admin-delete-btn"
                                onClick={() => deleteUser(user._id)}
                              >
                                ♲ Delete User
                              </button>
                            )}
                          </div>
                        </div>
                      </article>
                    ))
                  )}
                </div>
              )}
            </>
          )}
        </section>

        <div className="admin-bottom-note">
          <span>♡</span>
          <p>
            Empowering women entrepreneurs, one business at a time.
          </p>
        </div>
      </main>

      <footer className="admin-footer">
        © 2026 Aatmanirbhar Nari · Admin Dashboard
      </footer>
    </div>
  );
}

export default AdminDashboard;
