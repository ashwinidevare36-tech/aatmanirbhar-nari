
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

function MyProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    description: ''
  });

  const [editingId, setEditingId] = useState(null);

  const token = localStorage.getItem('token');

  const fetchProducts = async () => {
    try {
      const response = await fetch(
        'https://aatmanirbhar-nari-ia34.onrender.com/api/product/my-products',
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load products');
      }

      setProducts(data);
      setMessage('');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      setMessage('Please login first.');
      setLoading(false);
      return;
    }

    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: '',
      price: '',
      description: ''
    });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const isEditing = Boolean(editingId);

      const response = await fetch(
        isEditing
          ? `https://aatmanirbhar-nari-ia34.onrender.com/api/product/${editingId}`
          : 'https://aatmanirbhar-nari-ia34.onrender.com/api/product',
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            ...formData,
            price: Number(formData.price)
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to save product');
      }

      alert(
        isEditing
          ? 'Product Updated Successfully!'
          : 'Product Added Successfully!'
      );

      resetForm();
      await fetchProducts();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product._id);

    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      description: product.description
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      const response = await fetch(
        `https://aatmanirbhar-nari-ia34.onrender.com/api/product/${id}`,
        {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Delete failed');
      }

      alert('Product Deleted Successfully!');
      await fetchProducts();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="container py-5 my-products-page">

      <div className="my-products-header">
        <span className="products-tag">GROW YOUR BUSINESS</span>
        <h2>My Products & Services</h2>
        <p>
          Showcase your products and services to customers.
          Manage your business offerings in one place.
        </p>
      </div>

      <form
        className="card p-4 shadow my-products-form"
        onSubmit={handleSubmit}
      >
        <div className="products-form-heading">
          <div>
            <h4>
              {editingId
                ? 'Edit Product / Service'
                : 'Add New Product / Service'}
            </h4>
            <p>Enter the details of your product or service below.</p>
          </div>
          <span className="products-form-icon">✦</span>
        </div>

        <div className="row g-3">

          <div className="col-md-6">
            <label className="form-label">Product / Service Name</label>
            <input
              className="form-control"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter product name"
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Category</label>
            <select
              className="form-select"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              <option value="Food">Food / Tiffin</option>
              <option value="Tailoring">Tailoring</option>
              <option value="Beauty">Beauty Services</option>
              <option value="Handicrafts">Handicrafts</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="col-md-6">
            <label className="form-label">Price (₹)</label>
            <input
              className="form-control"
              type="number"
              min="0"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Enter price"
              required
            />
          </div>

          <div className="col-12">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your product or service..."
              rows="4"
              required
            />
          </div>

        </div>

        <div className="products-form-actions">
          <button className="btn products-submit-btn" type="submit">
            {editingId ? 'Update Product' : '+ Add Product'}
          </button>

          {editingId && (
            <button
              type="button"
              className="btn products-cancel-btn"
              onClick={resetForm}
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      <div className="added-products-section">
        <div className="added-products-heading">
          <div>
            <h3>My Added Products</h3>
            <p>All your listed products and services.</p>
          </div>

          <span className="products-count">
            {products.length} Items
          </span>
        </div>

        {loading ? (
          <p className="products-status">Loading products...</p>
        ) : message ? (
          <div className="alert alert-danger">{message}</div>
        ) : products.length === 0 ? (
          <div className="products-empty">
            <div className="empty-product-icon">✦</div>
            <h4>No Products Added Yet</h4>
            <p>
              Start showcasing your products and services
              by adding your first item above.
            </p>
          </div>
        ) : (
          <div className="row g-4">
            {products.map((product) => (
              <div className="col-md-6 col-lg-4" key={product._id}>
                <div className="card product-item-card h-100">

                  <div className="product-card-top">
                    <span className="product-category">
                      {product.category}
                    </span>
                    <span className="product-star">✦</span>
                  </div>

                  <div className="product-card-body">
                    <h5>{product.name}</h5>

                    <h4 className="product-price">
                      ₹{product.price}
                    </h4>

                    <p>{product.description}</p>
                  </div>

                  <div className="product-card-actions">
                    <button
                      className="btn product-edit-btn"
                      onClick={() => handleEdit(product)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn product-delete-btn"
                      onClick={() => handleDelete(product._id)}
                    >
                      Delete
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="products-back-link">
        <Link to="/dashboard" className="btn products-back-btn">
          ← Back to Dashboard
        </Link>
      </div>

    </div>
  );
}

export default MyProducts;
