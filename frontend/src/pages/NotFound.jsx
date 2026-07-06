import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

function NotFound() {
  return (
    <div className="notfound-page container">
      <div className="code gradient-text">404</div>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 12 }}>Halaman Tidak Ditemukan</h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: 36 }}>
        Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan.
      </p>
      <Link to="/" className="btn btn-primary">
        <Home size={18} />
        Kembali ke Beranda
      </Link>
    </div>
  );
}

export default NotFound;
