import { useState, useEffect } from 'react';
import axios from 'axios';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import {
  User,
  MapPin,
  Hash,
  FileText,
  Pencil,
  CalendarDays,
  SendHorizonal,
  CheckCircle2,
  X,
  ShoppingCart
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatRupiah } from '../data/menuData';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function formatDate(date) {
  if (!date) return '';
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatDisplayDate(date) {
  if (!date) return '';
  return new Date(date).toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function SuccessModal({ orderId, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon">
          <CheckCircle2 size={36} />
        </div>
        <h2>Pesanan Berhasil! 🎉</h2>
        <p>
          Pesanan Anda telah kami terima dan sedang diproses oleh tim kami.
          Admin akan segera menghubungi Anda untuk konfirmasi.
        </p>
        <div style={{ marginBottom: 24 }}>
          <span className="order-id">ID Pesanan #{orderId}</span>
        </div>
        <button className="btn btn-primary" onClick={onClose} style={{ width: '100%', justifyContent: 'center' }}>
          Tutup
        </button>
      </div>
    </div>
  );
}

function OrderForm() {
  const { items, totalItems, totalPrice, clearCart } = useCart();
  
  const [form, setForm] = useState({
    name: '',
    address: '',
    quantity: '',
    notes: '',
    special_notes: '',
    delivery_date: '',
  });

  // Effect to sync cart with form initially
  useEffect(() => {
    if (items.length > 0) {
      const cartNotes = "Pesanan dari Keranjang:\n" + items.map(item => `- ${item.quantity}x ${item.menu.name}`).join('\n');
      setForm(prev => ({
        ...prev,
        quantity: totalItems.toString(),
        notes: prev.notes ? prev.notes : cartNotes
      }));
    }
  }, [items, totalItems]);

  const [calendarDate, setCalendarDate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successOrder, setSuccessOrder] = useState(null);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleCalendarChange = (date) => {
    setCalendarDate(date);
    setForm({ ...form, delivery_date: formatDate(date) });
    if (error) setError('');
  };

  const validate = () => {
    if (!form.name.trim()) return 'Nama pemesan wajib diisi.';
    if (!form.address.trim()) return 'Alamat pengiriman wajib diisi.';
    if (!form.quantity || Number(form.quantity) < 1) return 'Jumlah porsi minimal 1.';
    if (!form.delivery_date) return 'Tanggal pengiriman wajib dipilih dari kalender.';
    const selectedDate = new Date(form.delivery_date);
    if (selectedDate < today) return 'Tanggal pengiriman tidak boleh di masa lalu.';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const res = await axios.post(`${API_URL}/api/orders`, form);
      setSuccessOrder(res.data.orderId);
      
      // Reset form and cart after success
      setForm({ name: '', address: '', quantity: '', notes: '', special_notes: '', delivery_date: '' });
      setCalendarDate(null);
      clearCart();
    } catch (err) {
      setError(err.response?.data?.error || 'Gagal mengirim pesanan. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="order-page">
      <div className="container">
        <div className="order-page-header">
          <h1>Selesaikan <span className="gradient-text">Pesanan Anda</span></h1>
          <p>Lengkapi formulir pengiriman di bawah ini untuk memproses pesanan</p>
        </div>

        <div className="order-layout">
          {/* Form Section */}
          <form onSubmit={handleSubmit}>
            <div className="form-card">
              <h2>
                <span className="icon"><FileText size={20} /></span>
                Detail Pengiriman
              </h2>

              {error && (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
                  borderRadius: 8, padding: '12px 16px', marginBottom: 24,
                  color: 'var(--color-error)', fontSize: '0.9rem',
                }}>
                  <X size={16} style={{ flexShrink: 0 }} />
                  {error}
                </div>
              )}

              {/* Name */}
              <div className="form-group">
                <label htmlFor="name">Nama Pemesan <span className="required">*</span></label>
                <div className="input-icon-wrapper">
                  <User size={16} className="icon" />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="form-control"
                    placeholder="Contoh: Budi Santoso"
                    value={form.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                  />
                </div>
              </div>

              {/* Address */}
              <div className="form-group">
                <label htmlFor="address">Alamat Pengiriman <span className="required">*</span></label>
                <div className="input-icon-wrapper">
                  <MapPin size={16} className="icon" style={{ top: 20, transform: 'none' }} />
                  <textarea
                    id="address"
                    name="address"
                    className="form-control"
                    placeholder="Jl. Contoh No. 123, Kelurahan, Kecamatan, Kota"
                    value={form.address}
                    onChange={handleChange}
                    rows={3}
                    style={{ paddingLeft: 42 }}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                {/* Quantity */}
                <div className="form-group">
                  <label htmlFor="quantity">Total Porsi <span className="required">*</span></label>
                  <div className="input-icon-wrapper">
                    <Hash size={16} className="icon" />
                    <input
                      id="quantity"
                      name="quantity"
                      type="number"
                      className="form-control"
                      placeholder="Min. 50 porsi"
                      value={form.quantity}
                      onChange={handleChange}
                      min={1}
                      required
                    />
                  </div>
                </div>

                {/* Delivery Date (text display) */}
                <div className="form-group">
                  <label htmlFor="delivery_date">Tanggal Pengiriman <span className="required">*</span></label>
                  <div className="input-icon-wrapper">
                    <CalendarDays size={16} className="icon" />
                    <input
                      id="delivery_date"
                      name="delivery_date"
                      type="text"
                      className="form-control"
                      placeholder="Pilih dari kalender →"
                      value={form.delivery_date ? formatDisplayDate(form.delivery_date) : ''}
                      readOnly
                      style={{ cursor: 'default', paddingLeft: 42 }}
                    />
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div className="form-group">
                <label htmlFor="notes">Catatan Umum / Rincian Menu</label>
                <div className="input-icon-wrapper">
                  <FileText size={16} className="icon" style={{ top: 20, transform: 'none' }} />
                  <textarea
                    id="notes"
                    name="notes"
                    className="form-control"
                    placeholder="Catatan dari menu yang dipilih akan muncul di sini"
                    value={form.notes}
                    onChange={handleChange}
                    rows={4}
                    style={{ paddingLeft: 42 }}
                  />
                </div>
              </div>

              {/* Special Notes */}
              <div className="form-group">
                <label htmlFor="special_notes">
                  <span style={{ color: 'var(--color-accent)' }}>★</span> Catatan Khusus
                </label>
                <div className="input-icon-wrapper">
                  <Pencil size={16} className="icon" style={{ top: 20, transform: 'none' }} />
                  <textarea
                    id="special_notes"
                    name="special_notes"
                    className="form-control"
                    placeholder="Contoh: Ada tamu yang alergi seafood, dll."
                    value={form.special_notes}
                    onChange={handleChange}
                    rows={2}
                    style={{ paddingLeft: 42 }}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
                style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '16px' }}
              >
                {loading ? (
                  <>
                    <span className="spinner" />
                    Memproses...
                  </>
                ) : (
                  <>
                    <SendHorizonal size={18} />
                    Kirim Pesanan Sekarang
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Right Panel: Cart Summary + Calendar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Cart Summary */}
            <div className="calendar-panel">
              <h3>
                <ShoppingCart size={18} />
                Ringkasan Keranjang
              </h3>
              {items.length === 0 ? (
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Keranjang Anda kosong. Anda bisa mengisi jumlah porsi secara manual atau <a href="/menu" style={{ color: 'var(--color-primary)' }}>pilih menu</a> terlebih dahulu.</p>
              ) : (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20, maxHeight: '200px', overflowY: 'auto' }}>
                    {items.map(item => (
                      <div key={item.menu.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                        <div>
                          <span>{item.quantity}x </span>
                          <span style={{ color: 'var(--color-text-muted)' }}>{item.menu.name}</span>
                        </div>
                        <span style={{ fontWeight: 600 }}>{formatRupiah(item.menu.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 16, display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem' }}>
                    <span>Total:</span>
                    <span style={{ color: 'var(--color-primary)' }}>{formatRupiah(totalPrice)}</span>
                  </div>
                </>
              )}
            </div>

            {/* Calendar */}
            <div className="calendar-panel">
              <h3>
                <CalendarDays size={18} />
                Pilih Tanggal Pengiriman
              </h3>
              <Calendar
                onChange={handleCalendarChange}
                value={calendarDate}
                minDate={today}
                locale="id-ID"
                tileDisabled={({ date }) => date < today}
              />
              {calendarDate ? (
                <div className="selected-date-display">
                  📅 {formatDisplayDate(calendarDate)}
                </div>
              ) : (
                <div className="selected-date-display" style={{ color: 'var(--color-text-muted)', background: 'rgba(255,255,255,0.03)' }}>
                  Belum ada tanggal dipilih
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {successOrder && (
        <SuccessModal orderId={successOrder} onClose={() => setSuccessOrder(null)} />
      )}
    </div>
  );
}

export default OrderForm;
