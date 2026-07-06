import { useCart } from '../context/CartContext';
import { formatRupiah } from '../data/menuData';
import { ShoppingCart, X, Plus, Minus, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function CartSidebar({ isOpen, onClose }) {
  const { items, removeItem, updateQty, totalItems, totalPrice } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    onClose();
    navigate('/order');
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="cart-backdrop" 
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>
            <ShoppingCart size={20} />
            Keranjang ({totalItems})
          </h2>
          <button className="btn-close-cart" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="cart-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <ShoppingCart size={48} className="empty-icon" />
              <p>Keranjang Anda masih kosong</p>
            </div>
          ) : (
            <div className="cart-items">
              {items.map((item) => (
                <div key={item.menu.id} className="cart-item">
                  <div className="item-emoji">{item.menu.emoji}</div>
                  <div className="item-details">
                    <h4>{item.menu.name}</h4>
                    <div className="item-price">{formatRupiah(item.menu.price)}</div>
                    
                    <div className="item-controls">
                      <div className="qty-control">
                        <button 
                          onClick={() => updateQty(item.menu.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={14} />
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQty(item.menu.id, item.quantity + 1)}>
                          <Plus size={14} />
                        </button>
                      </div>
                      <button 
                        className="btn-remove"
                        onClick={() => removeItem(item.menu.id)}
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-footer">
            <div className="cart-summary">
              <span>Total Estimasi:</span>
              <span className="total-price">{formatRupiah(totalPrice)}</span>
            </div>
            <button className="btn btn-primary btn-checkout" onClick={handleCheckout}>
              Lanjut ke Pemesanan
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default CartSidebar;
