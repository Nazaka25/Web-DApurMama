import { useState } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS, formatRupiah } from '../data/menuData';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Check, Filter } from 'lucide-react';

function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const { items, addItem } = useCart();

  const filteredItems = activeCategory === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  const isInCart = (menuId) => items.some(item => item.menu.id === menuId);

  return (
    <div className="menu-page">
      <div className="container">
        <div className="menu-header">
          <div className="menu-header-text">
            <h1>Pilih <span className="gradient-text">Menu Favoritmu</span></h1>
            <p>Jelajahi berbagai pilihan menu lezat kami, pilih yang Anda suka, dan tambahkan ke keranjang pesanan.</p>
          </div>
        </div>

        {/* Categories */}
        <div className="menu-categories-wrapper">
          <div className="menu-categories">
            {MENU_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="menu-grid">
          {filteredItems.map(item => (
            <div key={item.id} className="menu-card">
              <div className="menu-card-img">
                <span className="emoji">{item.emoji}</span>
                <div className="menu-tags">
                  {item.popular && <span className="tag popular">Populer</span>}
                  {item.tags?.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="menu-card-content">
                <h3>{item.name}</h3>
                <p className="desc">{item.description}</p>
                <div className="menu-card-footer">
                  <span className="price">{formatRupiah(item.price)}</span>
                  {isInCart(item.id) ? (
                    <button className="btn-add-cart added" disabled>
                      <Check size={16} /> Di Keranjang
                    </button>
                  ) : (
                    <button className="btn-add-cart" onClick={() => addItem(item)}>
                      <ShoppingCart size={16} /> Tambah
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredItems.length === 0 && (
          <div className="empty-state">
            <Filter size={48} className="empty-icon" />
            <p>Menu untuk kategori ini belum tersedia.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MenuPage;
