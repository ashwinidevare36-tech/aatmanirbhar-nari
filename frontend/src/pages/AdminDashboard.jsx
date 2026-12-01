
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import '../App.css';

function AdminDashboard() {
  const navigate = useNavigate();

  const [businesses, setBusinesses] = useState([]);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [productLoading, setProductLoading] = useState(true);
  const [userLoading, setUserLoading] = useState(true);

  const [message, setMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  const token = localStorage.getItem('token');

  // FETCH ALL BUSINESSES
  const fetchBusinesses = async () => {
    try {
      const response = await fetch(
        'https://aatmanirbhar-nari-ia34.onrender.com/api/business/admin/all',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to fetch businesses');
      }

      setBusinesses(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  // FETCH ALL PRODUCTS
  const fetchProducts = async () => {
    try {
      const response = await fetch(
        'https://aatmanirbhar-nari-ia34.onrender.com/api/product/admin/all',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to fetch products');
      }

      setProducts(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setProductLoading(false);
    }
  };

  // FETCH ALL USERS
  const fetchUsers = async () => {
    try {
      const response = await fetch(
        'https://aatmanirbhar-nari-ia34.onrender.com/api/admin/users',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to fetch users');
      }

      setUsers(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setUserLoading(false);
    }
  };

  // LOAD DATA
  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    fetchBusinesses();
    fetchProducts();
    fetchUsers();
  }, []);

  // APPROVE OR REJECT BUSINESS
  const updateStatus = async (id, status) => {
    try {
      setMessage('');

      const response = await fetch(
        `https://aatmanirbhar-nari-ia34.onrender.com/api/business/admin/${id}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Status update failed');
      }

      setMessage(data.message);
      await fetchBusinesses();
    } catch (error) {
      setMessage(error.message);
    }
  };

  // DELETE PRODUCT
  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this product?'
    );

    if (!confirmDelete) return;

    try {
      setMessage('');

      const response = await fetch(
        `https://aatmanirbhar-nari-ia34.onrender.com/api/product/admin/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Product deletion failed');
      }

      setMessage(data.message);
      await fetchProducts();
    } catch (error) {
      setMessage(error.message);
    }
  };

  // DELETE USER
  const deleteUser = async (id, role) => {
    if (role === 'admin') {
      setMessage('Admin accounts cannot be deleted here.');
      return;
    }

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this user?'
    );

    if (!confirmDelete) return;

    try {
      setMessage('');

      const response = await fetch(
        `https://aatmanirbhar-nari-ia34.onrender.com/api/admin/users/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'User deletion failed');
      }

      setMessage(data.message);
      await fetchUsers();
    } catch (error) {
      setMessage(error.message);
    }
  };

  // DOWNLOAD EXCEL REPORT
  const downloadExcelReport = () => {
    const businessData = businesses.map((b) => ({
      BusinessName: b.businessName,
      OwnerName: b.ownerName,
      Category: b.category,
      Phone: b.phone,
      Address: b.address,
      Status: b.approvalStatus
    }));

    const productData = products.map((p) => ({
      ProductName: p.name,
      Category: p.category,
      Price: p.price,
      Description: p.description
    }));

    const userData = users.map((u) => ({
      FullName: u.fullName,
      Email: u.email,
      Phone: u.phone,
      Role: u.role
    }));

    const workbook = XLSX.utils.book_new();

    const businessSheet = XLSX.utils.json_to_sheet(businessData);
    const productSheet = XLSX.utils.json_to_sheet(productData);
    const userSheet = XLSX.utils.json_to_sheet(userData);

    XLSX.utils.book_append_sheet(workbook, businessSheet, 'Businesses');
    XLSX.utils.book_append_sheet(workbook, productSheet, 'Products');
    XLSX.utils.book_append_sheet(workbook, userSheet, 'Users');

    XLSX.writeFile(
      workbook,
      'Aatmanirbhar_Nari_Report.xlsx'
    );
  };

  // DOWNLOAD PDF REPORT
  const downloadPDFReport = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text('Aatmanirbhar Nari - Portal Report', 14, 20);

    doc.setFontSize(11);
    doc.text(
      `Generated Date: ${new Date().toLocaleDateString()}`,
      14,
      30
    );

    // BUSINESS REPORT
    doc.setFontSize(14);
    doc.text('Business Report', 14, 42);

    autoTable(doc, {
      startY: 48,
      head: [['Business Name', 'Owner', 'Category', 'Phone', 'Status']],
      body: businesses.map((b) => [
        b.businessName || '',
        b.ownerName || '',
        b.category || '',
        b.phone || '',
        b.approvalStatus || ''
      ]),
      styles: { fontSize: 8 },
      theme: 'grid'
    });

    // PRODUCTS REPORT
    let nextY = doc.lastAutoTable.finalY + 15;

    doc.setFontSize(14);
    doc.text('Products Report', 14, nextY);

    autoTable(doc, {
      startY: nextY + 5,
      head: [['Product Name', 'Category', 'Price', 'Description']],
      body: products.map((p) => [
        p.name || '',
        p.category || '',
        String(p.price ?? ''),
        p.description || ''
      ]),
      styles: { fontSize: 8 },
      theme: 'grid'
    });

    // USERS REPORT
    nextY = doc.lastAutoTable.finalY + 15;

    doc.setFontSize(14);
    doc.text('Users Report', 14, nextY);

    autoTable(doc, {
      startY: nextY + 5,
      head: [['Full Name', 'Email', 'Phone', 'Role']],
      body: users.map((u) => [
        u.fullName || '',
        u.email || '',
        u.phone || '',
        u.role || ''
      ]),
      styles: { fontSize: 8 },
      theme: 'grid'
    });

    doc.save('Aatmanirbhar_Nari_Report.pdf');
  };

  // PRINT REPORT
  const printReport = () => {
    window.print();
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  // BUSINESS COUNTS
  const pendingCount = businesses.filter(
    (b) => b.approvalStatus === 'Pending'
  ).length;

  const approvedCount = businesses.filter(
    (b) => b.approvalStatus === 'Approved'
  ).length;

  const rejectedCount = businesses.filter(
    (b) => b.approvalStatus === 'Rejected'
  ).length;

  // USER COUNTS
  const entrepreneurCount = users.filter(
    (user) => user.role === 'entrepreneur'
  ).length;

  const customerCount = users.filter(
    (user) => user.role === 'customer'
  ).length;

  // REPORT STATISTICS
  const totalBusinesses = businesses.length;
  const totalProducts = products.length;
  const totalUsers = users.length;

  const businessCategories = [
    ...new Set(
      businesses.map((b) => b.category).filter(Boolean)
    )
  ];

  const categoryReports = businessCategories.map((category) => ({
    name: category,
    count: businesses.filter(
      (b) => b.category === category
    ).length
  }));

  const getPercentage = (count, total) => {
    if (total === 0) return 0;
    return Math.round((count / total) * 100);
  };

  // FILTER USERS BY SEARCH AND ROLE
  const filteredUsers = users.filter((user) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      user.fullName?.toLowerCase().includes(search) ||
      user.email?.toLowerCase().includes(search) ||
      user.phone?.toString().includes(search);

    const matchesRole =
      roleFilter === 'all' || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  return (
    <div className="container py-5">

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
        <div>
          <h2>Aatmanirbhar Nari</h2>
          <h3>Admin Dashboard ⚙️</h3>
          <p>Manage and monitor the portal.</p>
        </div>

        <button className="btn btn-danger" onClick={logout}>
          Logout
        </button>
      </div>

      {message && (
        <div className="alert alert-info mt-3">
          {message}
        </div>
      )}

      {/* BUSINESS COUNTS */}
      <div className="row g-4 mt-3">

        <div className="col-md-3">
          <div className="card p-4 shadow-sm h-100">
            <h5>Total Businesses</h5>
            <h2>{businesses.length}</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-4 shadow-sm h-100">
            <h5>Pending</h5>
            <h2>{pendingCount}</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-4 shadow-sm h-100">
            <h5>Approved</h5>
            <h2>{approvedCount}</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-4 shadow-sm h-100">
            <h5>Rejected</h5>
            <h2>{rejectedCount}</h2>
          </div>
        </div>

      </div>

      {/* USERS COUNTS */}
      <div className="row g-4 mt-3">

        <div className="col-md-4">
          <div className="card p-4 shadow-sm h-100">
            <h5>Total Users</h5>
            <h2>{users.length}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-4 shadow-sm h-100">
            <h5>Entrepreneurs</h5>
            <h2>{entrepreneurCount}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-4 shadow-sm h-100">
            <h5>Customers</h5>
            <h2>{customerCount}</h2>
          </div>
        </div>

      </div>

      {/* ADMIN REPORTS SECTION */}
      <div id="admin-report-section" className="card p-4 shadow-sm mt-4">

        <h4>📊 Portal Reports & Statistics</h4>

        <p className="text-muted">
          Overview of businesses, users and products on the portal.
        </p>

        {/* DOWNLOAD AND PRINT BUTTONS */}
        <div className="d-flex justify-content-end gap-2 flex-wrap mb-3 no-print">

          <button
            className="btn btn-success"
            onClick={downloadExcelReport}
          >
            📥 Download Excel Report
          </button>

          <button
            className="btn btn-danger"
            onClick={downloadPDFReport}
          >
            📄 Download PDF Report
          </button>

          <button
            className="btn btn-primary"
            onClick={printReport}
          >
            🖨️ Print Report
          </button>

        </div>

        {/* MAIN STATISTICS */}
        <div className="row g-3 mt-2">

          <div className="col-md-4">
            <div className="card p-3 bg-light h-100">
              <h6>Total Businesses</h6>
              <h2>{totalBusinesses}</h2>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-3 bg-light h-100">
              <h6>Total Products</h6>
              <h2>{totalProducts}</h2>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-3 bg-light h-100">
              <h6>Total Users</h6>
              <h2>{totalUsers}</h2>
            </div>
          </div>

        </div>

        {/* BUSINESS STATUS REPORT */}
        <h5 className="mt-4">Business Approval Report</h5>

        <div className="row g-3 mt-1">

          <div className="col-md-4">
            <div className="card p-3 border-warning h-100">
              <h6>Pending Businesses</h6>
              <h3>{pendingCount}</h3>
              <p className="mb-0">
                {getPercentage(pendingCount, totalBusinesses)}% of businesses
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-3 border-success h-100">
              <h6>Approved Businesses</h6>
              <h3>{approvedCount}</h3>
              <p className="mb-0">
                {getPercentage(approvedCount, totalBusinesses)}% of businesses
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-3 border-danger h-100">
              <h6>Rejected Businesses</h6>
              <h3>{rejectedCount}</h3>
              <p className="mb-0">
                {getPercentage(rejectedCount, totalBusinesses)}% of businesses
              </p>
            </div>
          </div>

        </div>

        {/* USER REPORT */}
        <h5 className="mt-4">User Registration Report</h5>

        <div className="row g-3 mt-1">

          <div className="col-md-6">
            <div className="card p-3 bg-light h-100">
              <h6>Total Entrepreneurs</h6>
              <h3>{entrepreneurCount}</h3>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card p-3 bg-light h-100">
              <h6>Total Customers</h6>
              <h3>{customerCount}</h3>
            </div>
          </div>

        </div>

        {/* CATEGORY REPORT */}
        <h5 className="mt-4">Business Category Report</h5>

        {categoryReports.length === 0 ? (
          <p>No business category data available.</p>
        ) : (
          <div className="table-responsive mt-2">

            <table className="table table-bordered table-hover">

              <thead className="table-light">
                <tr>
                  <th>Sr. No.</th>
                  <th>Business Category</th>
                  <th>Total Businesses</th>
                </tr>
              </thead>

              <tbody>
                {categoryReports.map((category, index) => (
                  <tr key={category.name}>
                    <td>{index + 1}</td>
                    <td>{category.name}</td>
                    <td>{category.count}</td>
                  </tr>
                ))}
              </tbody>

            </table>

          </div>
        )}

      </div>

      {/* USERS MANAGEMENT */}
      <div className="card p-4 shadow-sm mt-4">

        <h4>Manage Registered Users</h4>

        <p>
          View and manage all registered entrepreneurs and customers.
        </p>

        <div className="row g-3 mt-2">

          <div className="col-md-7">
            <input
              type="text"
              className="form-control"
              placeholder="Search by name, email or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="col-md-5">
            <select
              className="form-select"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="all">All Users</option>
              <option value="entrepreneur">Entrepreneurs</option>
              <option value="customer">Customers</option>
              <option value="admin">Admin</option>
            </select>
          </div>

        </div>

        {userLoading ? (
          <p>Loading users...</p>
        ) : filteredUsers.length === 0 ? (
          <p className="text-danger mt-3">
            No matching users found.
          </p>
        ) : (
          <div className="table-responsive mt-3">

            <table className="table table-bordered table-hover align-middle">

              <thead className="table-light">
                <tr>
                  <th>Sr. No.</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Registered On</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user, index) => (
                  <tr key={user._id}>

                    <td>{index + 1}</td>
                    <td>{user.fullName}</td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>

                    <td>
                      <span className={
                        user.role === 'entrepreneur'
                          ? 'badge bg-success'
                          : user.role === 'customer'
                          ? 'badge bg-primary'
                          : 'badge bg-dark'
                      }>
                        {user.role}
                      </span>
                    </td>

                    <td>
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString()
                        : 'Not available'}
                    </td>

                    <td>
                      {user.role === 'admin' ? (
                        <span className="text-muted">
                          Protected
                        </span>
                      ) : (
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => deleteUser(user._id, user.role)}
                        >
                          Delete
                        </button>
                      )}
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>

          </div>
        )}

        <p className="text-muted mt-2">
          Showing {filteredUsers.length} of {users.length} users.
        </p>

      </div>

      {/* BUSINESS MANAGEMENT */}
      <div className="card p-4 shadow-sm mt-4">

        <h4>Manage Business Profiles</h4>

        {loading ? (
          <p>Loading businesses...</p>
        ) : businesses.length === 0 ? (
          <p>No business profiles available.</p>
        ) : (
          <div className="row g-4 mt-2">

            {businesses.map((business) => (
              <div className="col-md-6" key={business._id}>

                <div className="card p-3 shadow-sm h-100">

                  <h5>{business.businessName}</h5>

                  <p>
                    <strong>Owner:</strong> {business.ownerName}
                  </p>

                  <p>
                    <strong>Email:</strong>{' '}
                    {business.owner?.email || 'Not available'}
                  </p>

                  <p>
                    <strong>Category:</strong> {business.category}
                  </p>

                  <p>
                    <strong>Phone:</strong> {business.phone}
                  </p>

                  <p>
                    <strong>Address:</strong> {business.address}
                  </p>

                  <p>
                    <strong>Description:</strong>{' '}
                    {business.description || 'Not available'}
                  </p>

                  <p>
                    <strong>Services:</strong>{' '}
                    {business.services || 'Not available'}
                  </p>

                  <p>
                    <strong>Availability:</strong>{' '}
                    {business.availability || 'Not available'}
                  </p>

                  <p>
                    <strong>Status:</strong>{' '}

                    <span className={
                      business.approvalStatus === 'Approved'
                        ? 'text-success'
                        : business.approvalStatus === 'Rejected'
                        ? 'text-danger'
                        : 'text-warning'
                    }>
                      {business.approvalStatus}
                    </span>
                  </p>

                  <div className="d-flex gap-2 flex-wrap">

                    <button
                      className="btn btn-success"
                      onClick={() => updateStatus(business._id, 'Approved')}
                      disabled={business.approvalStatus === 'Approved'}
                    >
                      Approve
                    </button>

                    <button
                      className="btn btn-danger"
                      onClick={() => updateStatus(business._id, 'Rejected')}
                      disabled={business.approvalStatus === 'Rejected'}
                    >
                      Reject
                    </button>

                    <button
                      className="btn btn-secondary"
                      onClick={() => updateStatus(business._id, 'Pending')}
                      disabled={business.approvalStatus === 'Pending'}
                    >
                      Reset
                    </button>

                  </div>

                </div>
              </div>
            ))}

          </div>
        )}

      </div>

      {/* PRODUCT MANAGEMENT */}
      <div className="card p-4 shadow-sm mt-4">

        <h4>Manage Products</h4>

        <p>
          View and manage products added by entrepreneurs.
        </p>

        {productLoading ? (
          <p>Loading products...</p>
        ) : products.length === 0 ? (
          <p>No products available.</p>
        ) : (
          <div className="row g-4 mt-2">

            {products.map((product) => (
              <div className="col-md-6 col-lg-4" key={product._id}>

                <div className="card p-3 shadow-sm h-100">

                  <h5>{product.name}</h5>

                  <p>
                    <strong>Owner:</strong>{' '}
                    {product.owner?.fullName || 'Not available'}
                  </p>

                  <p>
                    <strong>Email:</strong>{' '}
                    {product.owner?.email || 'Not available'}
                  </p>

                  <p>
                    <strong>Category:</strong> {product.category}
                  </p>

                  <h5 className="text-success">
                    Price: ₹{product.price}
                  </h5>

                  <p>{product.description}</p>

                  <button
                    className="btn btn-danger mt-auto"
                    onClick={() => deleteProduct(product._id)}
                  >
                    Delete Product
                  </button>

                </div>
              </div>
            ))}

          </div>
        )}

      </div>

      <Link to="/" className="btn btn-outline-success mt-4">
        Back to Home
      </Link>

    </div>
  );
}

export default AdminDashboard;
