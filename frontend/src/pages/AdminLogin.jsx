import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, User, LogIn, X } from 'lucide-react';

function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = (e) => {
    e.preventDefault();
    const success = login(username, password);
    if (success) {
      navigate('/admin');
    } else {
      setError('Username atau password salah.');
    }
  };

  return (
    <div className="order-page" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ maxWidth: '440px' }}>
        <div className="form-card" style={{ textAlign: 'center' }}>
          <div style={{
            width: 64, height: 64, borderRadius: '50%', background: 'rgba(245,121,58,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px',
            color: 'var(--color-primary)'
          }}>
            <Lock size={32} />
          </div>
          
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 8 }}>Admin Login</h1>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: 32 }}>
            Masuk untuk mengakses Dashboard Admin
          </p>

          {error && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10,
              background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
              borderRadius: 8, padding: '12px 16px', marginBottom: 24,
              color: 'var(--color-error)', fontSize: '0.9rem', textAlign: 'left'
            }}>
              <X size={16} style={{ flexShrink: 0 }} />
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} style={{ textAlign: 'left' }}>
            <div className="form-group">
              <label>Username</label>
              <div className="input-icon-wrapper">
                <User size={16} className="icon" />
                <input
                  type="text"
                  className="form-control"
                  placeholder="Masukkan username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 32 }}>
              <label>Password</label>
              <div className="input-icon-wrapper">
                <Lock size={16} className="icon" />
                <input
                  type="password"
                  className="form-control"
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              <LogIn size={18} />
              Masuk
            </button>
          </form>
          
          <div style={{ marginTop: 20, fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
            Gunakan <strong>admin</strong> / <strong>admin123</strong> untuk demo.
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
