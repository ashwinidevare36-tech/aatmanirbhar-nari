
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

      alert(isEditing ? 'Product Updated Successfully!' : 'Product Added Successfully!');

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
    <div className="container py-5">
      <h2>My Products & Services</h2>
      <p>Add and manage your business products or services.</p>

      <form className="card p-4 shadow mb-4" onSubmit={handleSubmit}>
        <h4 className="mb-3">
          {editingId ? 'Edit Product / Service' : 'Add New Product / Service'}
        </h4>

        <label className="form-label">Product / Service Name</label>
        <input
          className="form-control mb-3"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label className="form-label">Category</label>
        <select
          className="form-select mb-3"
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

        <label className="form-label">Price (₹)</label>
        <input
          className="form-control mb-3"
          type="number"
          min="0"
          name="price"
          value={formData.price}
          onChange={handleChange}
          required
        />

        <label className="form-label">Description</label>
        <textarea
          className="form-control mb-3"
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <button className="btn btn-success" type="submit">
          {editingId ? 'Update Product' : 'Add Product'}
        </button>

        {editingId && (
          <button
            type="button"
            className="btn btn-secondary mt-2"
            onClick={resetForm}
          >
            Cancel Edit
          </button>
        )}
      </form>

      <h4>My Added Products</h4>

      {loading ? (
        <p>Loading products...</p>
      ) : message ? (
        <div className="alert alert-danger">{message}</div>
      ) : products.length === 0 ? (
        <p>No products added yet.</p>
      ) : (
        <div className="row g-3">
          {products.map((product) => (
            <div className="col-md-4" key={product._id}>
              <div className="card p-3 h-100">
                <h5>{product.name}</h5>
                <p>Category: {product.category}</p>
                <h6>Price: ₹{product.price}</h6>
                <p>{product.description}</p>

                <button
                  className="btn btn-warning mb-2"
                  onClick={() => handleEdit(product)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(product._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Link to="/dashboard" className="btn btn-outline-success mt-4">
        Back to Dashboard
      </Link>
    </div>
  );
}

export default MyProducts;
