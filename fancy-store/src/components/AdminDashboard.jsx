import React, { useState, useEffect } from 'react';
import { fetchAllAdminData, updateBanners, saveCategory, deleteCategory, saveProduct, deleteProduct } from '../api';
import './AdminDashboard.css';

export default function AdminDashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState('products');
  const [data, setData] = useState({ banners: { desktop: '', mobile: '' }, categories: [], products: [] });
  const [loading, setLoading] = useState(true);

  // Form states
  const [productForm, setProductForm] = useState({ id: 0, code: '', name: '', categoryId: '', image: '', price: '', originalPrice: '', priceNote: '', isOffer: false });
  const [categoryForm, setCategoryForm] = useState({ id: '', title: '', type: 'strip', image_desktop: '', image_mobile: '', url: '', hidden: false });
  const [bannerForm, setBannerForm] = useState({ desktop: '', mobile: '' });
  const [bulkInput, setBulkInput] = useState('');

  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = async () => {
    setLoading(true);
    try {
      const allData = await fetchAllAdminData();
      setData(allData);
      setBannerForm(allData.banners);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    await saveProduct(productForm);
    setProductForm({ id: 0, code: '', name: '', categoryId: '', image: '', price: '', originalPrice: '', priceNote: '', isOffer: false });
    refreshData();
  };

  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    await saveCategory(categoryForm);
    setCategoryForm({ id: '', title: '', type: 'strip', image_desktop: '', image_mobile: '', url: '', hidden: false });
    refreshData();
  };

  const handleBannerSubmit = async (e) => {
    e.preventDefault();
    await updateBanners(bannerForm);
    refreshData();
    alert("Banners updated!");
  };

  if (loading) return <div className="admin-loading">Loading Dashboard...</div>;

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <h1>Nova Store Admin</h1>
        <button className="logout-btn" onClick={onLogout}>LOGOUT</button>
      </header>

      <nav className="admin-nav">
        <button className={activeTab === 'banners' ? 'active' : ''} onClick={() => setActiveTab('banners')}>Banners</button>
        <button className={activeTab === 'categories' ? 'active' : ''} onClick={() => setActiveTab('categories')}>Categories</button>
        <button className={activeTab === 'products' ? 'active' : ''} onClick={() => setActiveTab('products')}>Products</button>
        <button className={activeTab === 'bulk' ? 'active' : ''} onClick={() => setActiveTab('bulk')}>Bulk Import</button>
      </nav>

      <div className="admin-content">
        {activeTab === 'banners' && (
          <section className="admin-section">
            <h2>Manage Banners</h2>
            <form onSubmit={handleBannerSubmit} className="admin-form">
              <div className="form-grid">
                <div className="form-group">
                  <label>Desktop Banner URL</label>
                  <input value={bannerForm.desktop} onChange={e => setBannerForm({...bannerForm, desktop: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Mobile Banner URL</label>
                  <input value={bannerForm.mobile} onChange={e => setBannerForm({...bannerForm, mobile: e.target.value})} />
                </div>
              </div>
              <button type="submit" className="save-btn">UPDATE BANNERS</button>
            </form>
          </section>
        )}

        {activeTab === 'categories' && (
          <section className="admin-section">
            <h2>Manage Categories</h2>
            <form onSubmit={handleCategorySubmit} className="admin-form">
              <div className="form-grid">
                <div className="form-group">
                  <label>ID (e.g. wm)</label>
                  <input value={categoryForm.id} onChange={e => setCategoryForm({...categoryForm, id: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Title</label>
                  <input value={categoryForm.title} onChange={e => setCategoryForm({...categoryForm, title: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Type</label>
                  <select value={categoryForm.type} onChange={e => setCategoryForm({...categoryForm, type: e.target.value})}>
                    <option value="main">Main (Grid)</option>
                    <option value="sub">Sub (Grid)</option>
                    <option value="strip">Strip (Bottom Scroller)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Desktop Image URL</label>
                  <input value={categoryForm.image_desktop} onChange={e => setCategoryForm({...categoryForm, image_desktop: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Mobile Image URL</label>
                  <input value={categoryForm.image_mobile} onChange={e => setCategoryForm({...categoryForm, image_mobile: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>External URL (Optional)</label>
                  <input value={categoryForm.url} onChange={e => setCategoryForm({...categoryForm, url: e.target.value})} />
                </div>
                <div className="form-group checkbox">
                   <input type="checkbox" checked={categoryForm.hidden} onChange={e => setCategoryForm({...categoryForm, hidden: e.target.checked})} />
                   <label>Hidden</label>
                </div>
              </div>
              <button type="submit" className="save-btn">SAVE CATEGORY</button>
            </form>

            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.categories.map(cat => (
                  <tr key={cat.id}>
                    <td>{cat.id}</td>
                    <td>{cat.title}</td>
                    <td>{cat.type}</td>
                    <td>{cat.hidden ? 'Hidden' : 'Visible'}</td>
                    <td>
                      <button className="edit-btn" onClick={() => setCategoryForm(cat)}>Edit</button>
                      <button className="delete-btn" onClick={async () => { if(window.confirm('Delete category?')) { await deleteCategory(cat.id); refreshData(); } }}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {activeTab === 'products' && (
          <section className="admin-section">
            <h2>Manage Products</h2>
            <form onSubmit={handleProductSubmit} className="admin-form">
              <div className="form-grid">
                <div className="form-group">
                  <label>PID (0 for new)</label>
                  <input type="number" value={productForm.id} disabled />
                </div>
                <div className="form-group">
                  <label>Code</label>
                  <input value={productForm.code} onChange={e => setProductForm({...productForm, code: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Name</label>
                  <input value={productForm.name} onChange={e => setProductForm({...productForm, name: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Category ID</label>
                  <select value={productForm.categoryId} onChange={e => setProductForm({...productForm, categoryId: e.target.value})}>
                    <option value="">Select Category</option>
                    {data.categories.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Image URL</label>
                  <input value={productForm.image} onChange={e => setProductForm({...productForm, image: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Price</label>
                  <input value={productForm.price} onChange={e => setProductForm({...productForm, price: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Original Price</label>
                  <input value={productForm.originalPrice} onChange={e => setProductForm({...productForm, originalPrice: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Price Note</label>
                  <input value={productForm.priceNote} onChange={e => setProductForm({...productForm, priceNote: e.target.value})} />
                </div>
                <div className="form-group checkbox">
                   <input type="checkbox" checked={productForm.isOffer} onChange={e => setProductForm({...productForm, isOffer: e.target.checked})} />
                   <label>Is Offer</label>
                </div>
              </div>
              <button type="submit" className="save-btn">SAVE PRODUCT</button>
              {productForm.id > 0 && <button type="button" className="cancel-btn" onClick={() => setProductForm({id:0, code:'', name:'', categoryId:'', image:'', price:'', originalPrice:'', priceNote:'', isOffer:false})}>NEW PRODUCT</button>}
            </form>

            <table className="admin-table">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.products.map(prod => (
                  <tr key={prod.id}>
                    <td>{prod.code}</td>
                    <td>{prod.name.substring(0, 30)}...</td>
                    <td>{prod.categoryId}</td>
                    <td>{prod.price}</td>
                    <td>
                      <button className="edit-btn" onClick={() => setProductForm(prod)}>Edit</button>
                      <button className="delete-btn" onClick={async () => { if(window.confirm('Delete product?')) { await deleteProduct(prod.id); refreshData(); } }}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {activeTab === 'bulk' && (
          <section className="admin-section">
            <h2>Bulk Import Products</h2>
            <p>Paste a JSON array of products or raw data to update the database. Each product should have: 
              <code>categoryId, code, name, image, price, originalPrice, url, isOffer</code>
            </p>
            <div className="form-group">
              <textarea 
                value={bulkInput} 
                onChange={e => setBulkInput(e.target.value)} 
                placeholder='[{"categoryId": "wm", "code": "F2...", "name": "...", "price": "100 ֏", ...}]'
                rows={15}
                className="bulk-textarea"
              />
            </div>
            <button className="save-btn" onClick={async () => {
              try {
                const products = JSON.parse(bulkInput);
                if (Array.isArray(products)) {
                  for (let p of products) {
                    await saveProduct(p);
                  }
                  alert("Bulk import successful!");
                  setBulkInput('');
                  refreshData();
                } else {
                  alert("Please provide a valid JSON array.");
                }
              } catch (e) {
                alert("Invalid JSON format.");
              }
            }}>IMPORT PRODUCTS</button>
          </section>
        )}
      </div>
    </div>
  );
}
