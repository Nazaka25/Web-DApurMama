import { Link, NavLink } from 'react-router-dom';
import { ChefHat, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

function Navbar({ onOpenCart }) {
  const { totalItems } = useCart();
  const { isAdmin, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo">
          <div className="logo-icon">
            <ChefHat size={20} color="white" />
          </div>
          Dapur<span>Sofie</span>
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <ul className="navbar-links" style={{ display: 'flex', gap: 8, listStyle: 'none', margin: 0, padding: 0 }}>
            <li>
              <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
                Beranda
              </NavLink>
            </li>
            <li>
              <NavLink to="/menu" className={({ isActive }) => isActive ? 'active' : ''}>
                Pesan Sekarang
              </NavLink>
            </li>
            <li>
              <NavLink to="/order" className={({ isActive }) => isActive ? 'active' : ''}>
                Checkout
              </NavLink>
            </li>
            {isAdmin ? (
              <>
                <li>
                  <NavLink to="/admin" className={({ isActive }) => `btn-nav-cta ${isActive ? 'active' : ''}`}>
                    Dashboard Admin
                  </NavLink>
                </li>
                <li>
                  <button className="btn-ghost" onClick={logout} style={{ padding: '8px 12px', border: 'none', cursor: 'pointer' }}>
                    Logout
                  </button>
                </li>
              </>
            ) : null}
          </ul>
          
          {/* Cart Icon */}
          <button 
            className="btn-cart-nav" 
            onClick={onOpenCart}
            aria-label="Keranjang Belanja"
          >
            <ShoppingCart size={20} />
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
