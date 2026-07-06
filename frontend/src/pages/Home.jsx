import { Link } from 'react-router-dom';
import { 
  CalendarDays, 
  ClipboardList, 
  Truck, 
  BarChart3, 
  Star, 
  ArrowRight,
  Utensils,
  Clock,
  ShieldCheck
} from 'lucide-react';

const features = [
  {
    icon: <CalendarDays size={24} />,
    title: 'Pemesanan Kalender',
    description: 'Pilih tanggal pengiriman langsung dari kalender interaktif kami untuk kemudahan perencanaan acara Anda.',
  },
  {
    icon: <ClipboardList size={24} />,
    title: 'Catatan Khusus',
    description: 'Tambahkan catatan khusus mengenai alergi, preferensi diet, atau permintaan spesial lainnya.',
  },
  {
    icon: <Truck size={24} />,
    title: 'Pengiriman Tepat Waktu',
    description: 'Kami memastikan setiap pesanan tiba tepat waktu dan dalam kondisi terbaik di lokasi Anda.',
  },
  {
    icon: <BarChart3 size={24} />,
    title: 'Dashboard Admin',
    description: 'Pantau semua pesanan, ubah status, dan unduh laporan langsung dari dashboard yang informatif.',
  },
  {
    icon: <Utensils size={24} />,
    title: 'Menu Berkualitas',
    description: 'Dibuat dari bahan segar pilihan oleh chef berpengalaman untuk memastikan cita rasa terbaik.',
  },
  {
    icon: <ShieldCheck size={24} />,
    title: 'Terpercaya & Bersertifikat',
    description: 'Dapur bersertifikat halal dengan standar kebersihan tinggi untuk ketenangan pikiran Anda.',
  },
];

const testimonials = [
  { name: 'Budi Santoso', event: 'Pernikahan 500 pax', rating: 5, text: 'Makanannya luar biasa! Semua tamu sangat puas. Proses pemesanan juga sangat mudah.' },
  { name: 'Sari Dewi', event: 'Ulang Tahun 100 pax', rating: 5, text: 'Pelayanan profesional dan makanan selalu tepat waktu. Sudah 3 kali memakai Dapur Sofie!' },
  { name: 'Ahmad Fauzi', event: 'Seminar Kantor', rating: 5, text: 'Harga terjangkau, kualitas premium. Dashboard admin memudahkan monitoring pesanan saya.' },
];

function StarRating({ count }) {
  return (
    <div style={{ display: 'flex', gap: 3, marginBottom: 12 }}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} fill="#f0c040" color="#f0c040" />
      ))}
    </div>
  );
}

function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-badge">
            <span className="dot" />
            Catering Premium Terpercaya
          </div>
          <h1 className="hero-title">
            Pesan Catering Impian<br />
            <span className="gradient-text">Untuk Setiap Acara Anda</span>
          </h1>
          <p className="hero-subtitle">
            Dapur Sofie menghadirkan pengalaman catering premium dengan sistem pemesanan online yang mudah, 
            cepat, dan dapat dipantau secara real-time.
          </p>
          <div className="hero-actions">
            <Link to="/menu" className="btn btn-primary">
              <CalendarDays size={18} />
              Pilih Menu & Pesan
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ position: 'relative', zIndex: 1, padding: '0 0 60px' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 20,
          }}>
            {[
              { value: '500+', label: 'Event Sukses' },
              { value: '10K+', label: 'Porsi Tersaji' },
              { value: '98%', label: 'Kepuasan Klien' },
              { value: '5 Tahun', label: 'Berpengalaman' },
            ].map((stat, idx) => (
              <div key={idx} className="glass" style={{ borderRadius: 12, padding: '20px 24px', textAlign: 'center' }}>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-primary)' }}>{stat.value}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginTop: 4 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <p style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-primary)', marginBottom: 10 }}>Fitur Unggulan</p>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: 800 }}>Mengapa Memilih <span className="gradient-text">Dapur Sofie?</span></h2>
          </div>
          <div className="features-grid">
            {features.map((f, idx) => (
              <div key={idx} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ position: 'relative', zIndex: 1, padding: '60px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <p style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-primary)', marginBottom: 10 }}>Cara Kerja</p>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: 800 }}>Pesan dalam <span className="gradient-text">3 Langkah Mudah</span></h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
            {[
              { step: '01', title: 'Isi Formulir', desc: 'Lengkapi data nama, alamat, jumlah pesanan, dan pilih tanggal pengiriman lewat kalender.' },
              { step: '02', title: 'Kirim Pesanan', desc: 'Pesanan Anda langsung terkirim ke sistem kami dan admin akan segera memprosesnya.' },
              { step: '03', title: 'Terima Catering', desc: 'Kami mengantarkan pesanan tepat waktu ke lokasi Anda sesuai tanggal yang dipilih.' },
            ].map((item, idx) => (
              <div key={idx} style={{ textAlign: 'center', padding: '32px 24px' }}>
                <div style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--color-primary-glow), transparent)',
                  border: '2px solid var(--color-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  fontSize: '1.3rem',
                  fontWeight: 800,
                  color: 'var(--color-primary)',
                }}>
                  {item.step}
                </div>
                <h3 style={{ fontWeight: 700, marginBottom: 10 }}>{item.title}</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ position: 'relative', zIndex: 1, padding: '60px 0 80px' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <p style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-primary)', marginBottom: 10 }}>Testimoni</p>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: 800 }}>Apa Kata <span className="gradient-text">Pelanggan Kami?</span></h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            {testimonials.map((t, idx) => (
              <div key={idx} className="feature-card">
                <StarRating count={t.rating} />
                <p style={{ color: 'var(--color-text)', marginBottom: 20, lineHeight: 1.7, fontStyle: 'italic', fontSize: '0.9rem' }}>
                  "{t.text}"
                </p>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{t.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-primary)' }}>{t.event}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ position: 'relative', zIndex: 1, padding: '0 0 100px' }}>
        <div className="container">
          <div className="glass" style={{
            borderRadius: 24,
            padding: '60px 40px',
            textAlign: 'center',
            background: 'linear-gradient(135deg, rgba(245,121,58,0.1), rgba(155,89,182,0.1))',
            border: '1px solid rgba(245,121,58,0.2)',
          }}>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, marginBottom: 16 }}>
              Siap Memesan <span className="gradient-text">Catering Terbaik?</span>
            </h2>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 32, maxWidth: 500, margin: '0 auto 32px' }}>
              Hubungi kami sekarang atau langsung buat pesanan melalui sistem online kami yang mudah dan cepat.
            </p>
            <Link to="/menu" className="btn btn-primary" style={{ display: 'inline-flex' }}>
              Lihat Menu & Pesan
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
