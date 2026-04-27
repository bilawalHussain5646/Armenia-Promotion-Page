import React, { useState, useEffect } from 'react';
import { fetchAllAdminData, updateBanners, saveCategory, deleteCategory, saveProduct, deleteProduct } from '../api';
import './Dashboard.css';
import Loader from './Loader';

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        <div className="modal-header">
          <h3>{title}</h3>
        </div>
        {children}
      </div>
    </div>
  );
};

export default function Dashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState(localStorage.getItem('adminActiveTab') || 'products');
  const [data, setData] = useState({ banners: { desktop: '', mobile: '' }, categories: [], products: [] });
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Form states
  const [productForm, setProductForm] = useState({ id: 0, code: '', name: '', categoryId: '', image: '', price: '', originalPrice: '', priceNote: '', isOffer: false, url: '', learnMoreUrl: '' });
  const [categoryForm, setCategoryForm] = useState({ id: '', title: '', type: 'strip', image_desktop: '', image_mobile: '', url: '', hidden: false, order: 0 });
  const [bannerForm, setBannerForm] = useState({ desktop: '', mobile: '' });

  useEffect(() => {
    localStorage.setItem('adminActiveTab', activeTab);
  }, [activeTab]);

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
    setTimeout(() => setLoading(false), 800);
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    await saveProduct(productForm);
    setProductForm({ id: 0, code: '', name: '', categoryId: '', image: '', price: '', originalPrice: '', priceNote: '', isOffer: false, url: '', learnMoreUrl: '' });
    closeModal();
    refreshData();
  };

  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    await saveCategory(categoryForm);
    setCategoryForm({ id: '', title: '', type: 'strip', image_desktop: '', image_mobile: '', url: '', hidden: false, order: 0 });
    closeModal();
    refreshData();
  };

  const handleBannerSubmit = async (e) => {
    e.preventDefault();
    await updateBanners(bannerForm);
    refreshData();
    alert("Banners updated!");
  };

  const openModal = (type, item = null) => {
    if (type === 'product') {
      setProductForm(item || { id: 0, code: '', name: '', categoryId: '', image: '', price: '', originalPrice: '', priceNote: '', isOffer: false, url: '', learnMoreUrl: '' });
    } else if (type === 'category') {
      setCategoryForm(item || { id: '', title: '', type: 'strip', image_desktop: '', image_mobile: '', url: '', hidden: false, order: 0 });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const confirmDeleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this product? This action cannot be undone.")) {
      await deleteProduct(id);
      refreshData();
    }
  };

  const confirmDeleteCategory = async (id) => {
    if (window.confirm("Are you sure you want to delete this category? All products in this category may become orphaned.")) {
      await deleteCategory(id);
      refreshData();
    }
  };

  const toggleCategoryVisibility = async (cat) => {
    const action = cat.hidden ? "unhide" : "hide";
    if (window.confirm(`Are you sure you want to ${action} this category?`)) {
      await saveCategory({ ...cat, hidden: !cat.hidden });
      refreshData();
    }
  };

  if (loading) return <Loader fullPage={true} />;

  return (
    <div className={`dashboard-container ${isMobileMenuOpen ? 'mobile-menu-active' : ''}`}>
      {/* Mobile Top Header */}
      <header className="mobile-header">
        <button className="menu-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
           {isMobileMenuOpen ? '✕' : '☰'}
        </button>
        <h2>{activeTab.toUpperCase()} ADMIN</h2>
        <div style={{width: '40px'}}></div>
      </header>

      <aside className={`sidebar ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="sidebar-header hide-mobile">
          <h2>PROMOTION ADMIN</h2>
        </div>
        <nav className="sidebar-nav">
          <button className={activeTab === 'banners' ? 'active' : ''} onClick={() => { setActiveTab('banners'); setIsMobileMenuOpen(false); }}>Banners</button>
          <button className={activeTab === 'categories' ? 'active' : ''} onClick={() => { setActiveTab('categories'); setIsMobileMenuOpen(false); }}>Categories</button>
          <button className={activeTab === 'products' ? 'active' : ''} onClick={() => { setActiveTab('products'); setIsMobileMenuOpen(false); }}>Products</button>
        </nav>
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={onLogout}>Logout</button>
        </div>
      </aside>

      {/* Overlay to close menu on click outside */}
      {isMobileMenuOpen && <div className="mobile-overlay-dim" onClick={() => setIsMobileMenuOpen(false)}></div>}

      <main className="main-content">
        {activeTab === 'banners' && (
          <div className="admin-card">
            <div className="card-header">
              <h3>Manage Banners</h3>
            </div>
            <form onSubmit={handleBannerSubmit} className="admin-form">
              <div className="form-group">
                <label>Desktop Banner URL</label>
                <input value={bannerForm.desktop} onChange={e => setBannerForm({...bannerForm, desktop: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Mobile Banner URL</label>
                <input value={bannerForm.mobile} onChange={e => setBannerForm({...bannerForm, mobile: e.target.value})} />
              </div>
              <button type="submit" className="primary-btn">Update Banners</button>
            </form>
          </div>
        )}

        {activeTab === 'categories' && (
          <div className="admin-card">
            <div className="card-header">
              <h3>Categories</h3>
              <button className="add-btn" onClick={() => openModal('category')}>+ Add Category</button>
            </div>

            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Order</th>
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
                      <td>{cat.order}</td>
                      <td><strong>{cat.id}</strong></td>
                      <td>{cat.title}</td>
                      <td><span className="badge" style={{background: '#eee', color: '#666'}}>{cat.type}</span></td>
                      <td>
                        <span 
                          className={`badge ${cat.hidden ? 'hidden' : 'visible'}`}
                          style={{cursor: 'pointer'}}
                          onClick={() => toggleCategoryVisibility(cat)}
                        >
                          {cat.hidden ? 'Hidden' : 'Visible'}
                        </span>
                      </td>
                      <td>
                        <div className="actions-btns">
                          <button onClick={() => openModal('category', cat)}>Edit</button>
                          <button className="del" onClick={() => confirmDeleteCategory(cat.id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="admin-card">
            <div className="card-header">
              <h3>Products</h3>
              <button className="add-btn" onClick={() => openModal('product')}>+ Add Product</button>
            </div>

            <div className="table-container">
              <table className="data-table">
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
                      <td><strong>{prod.code}</strong></td>
                      <td>{prod.name.length > 50 ? prod.name.substring(0, 50) + "..." : prod.name}</td>
                      <td>{prod.categoryId}</td>
                      <td>{prod.price}</td>
                      <td>
                        <div className="actions-btns">
                          <button onClick={() => openModal('product', prod)}>Edit</button>
                          <button className="del" onClick={() => confirmDeleteProduct(prod.id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Modals */}
      {isModalOpen && activeTab === 'categories' && (
        <Modal 
          isOpen={isModalOpen} 
          onClose={closeModal} 
          title={categoryForm.id ? "Edit Category" : "Add Category"}
        >
          <form onSubmit={handleCategorySubmit} className="admin-form">
            <div className="form-row">
              <div className="form-group">
                <label>ID (Unique)</label>
                <input placeholder="e.g. wm" value={categoryForm.id} onChange={e => setCategoryForm({...categoryForm, id: e.target.value})} disabled={!!categoryForm.id} />
              </div>
              <div className="form-group">
                <label>Title</label>
                <input placeholder="e.g. Washing Machines" value={categoryForm.title} onChange={e => setCategoryForm({...categoryForm, title: e.target.value})} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Display Order</label>
                <input type="number" value={categoryForm.order} onChange={e => setCategoryForm({...categoryForm, order: parseInt(e.target.value) || 0})} />
              </div>
              <div className="form-group">
                <label>Type</label>
                <select value={categoryForm.type} onChange={e => setCategoryForm({...categoryForm, type: e.target.value})}>
                  <option value="main">Main (Grid)</option>
                  <option value="sub">Sub (Grid)</option>
                  <option value="strip">Strip (Bottom)</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Desktop Image URL</label>
              <input placeholder="https://..." value={categoryForm.image_desktop} onChange={e => setCategoryForm({...categoryForm, image_desktop: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Mobile Image URL</label>
              <input placeholder="https://..." value={categoryForm.image_mobile} onChange={e => setCategoryForm({...categoryForm, image_mobile: e.target.value})} />
            </div>
            <div className="form-group">
              <label>External URL (Optional)</label>
              <input placeholder="https://..." value={categoryForm.url} onChange={e => setCategoryForm({...categoryForm, url: e.target.value})} />
            </div>
            <label className="checkbox-label">
              <input type="checkbox" checked={categoryForm.hidden} onChange={e => setCategoryForm({...categoryForm, hidden: e.target.checked})} />
              Hide from Store
            </label>
            <button type="submit" className="primary-btn">Save Category</button>
          </form>
        </Modal>
      )}

      {isModalOpen && activeTab === 'products' && (
        <Modal 
          isOpen={isModalOpen} 
          onClose={closeModal} 
          title={productForm.id ? "Edit Product" : "Add Product"}
        >
          <form onSubmit={handleProductSubmit} className="admin-form">
            <div className="form-row">
              <div className="form-group">
                <label>Product Code</label>
                <input placeholder="e.g. F4V5RWP2T" value={productForm.code} onChange={e => setProductForm({...productForm, code: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select value={productForm.categoryId} onChange={e => setProductForm({...productForm, categoryId: e.target.value})}>
                  <option value="">Select Category</option>
                  {data.categories.map(c => {
                    const englishMapping = {
                      'wm': 'Washing Machine',
                      'ref': 'Refrigerator',
                      'dishwasher': 'Dishwasher',
                      'microwave': 'Microwave',
                      'vc': 'Vacuum Cleaner'
                    };
                    return <option key={c.id} value={c.id}>{englishMapping[c.id] || c.title}</option>;
                  })}
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Product Name</label>
              <input placeholder="e.g. LG VIVACE 9kg Washing Machine" value={productForm.name} onChange={e => setProductForm({...productForm, name: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Image URL</label>
              <input placeholder="https://..." value={productForm.image} onChange={e => setProductForm({...productForm, image: e.target.value})} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Current Price</label>
                <input placeholder="e.g. AED 2,499" value={productForm.price} onChange={e => setProductForm({...productForm, price: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Original Price (Optional)</label>
                <input placeholder="e.g. AED 3,299" value={productForm.originalPrice} onChange={e => setProductForm({...productForm, originalPrice: e.target.value})} />
              </div>
            </div>
            <div className="form-group">
              <label>Price Note (e.g. Inc. VAT)</label>
              <input placeholder="e.g. Including VAT" value={productForm.priceNote} onChange={e => setProductForm({...productForm, priceNote: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Buy Now URL</label>
              <input placeholder="https://..." value={productForm.url} onChange={e => setProductForm({...productForm, url: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Learn More URL</label>
              <input placeholder="https://..." value={productForm.learnMoreUrl} onChange={e => setProductForm({...productForm, learnMoreUrl: e.target.value})} />
            </div>
            <label className="checkbox-label">
              <input type="checkbox" checked={productForm.isOffer} onChange={e => setProductForm({...productForm, isOffer: e.target.checked})} />
              Mark as Special Offer
            </label>
            <button type="submit" className="primary-btn">{productForm.id ? 'Update Product' : 'Create Product'}</button>
          </form>
        </Modal>
      )}
    </div>
  );
}
