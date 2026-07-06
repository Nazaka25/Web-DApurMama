import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import {
  BarChart3,
  RefreshCw,
  Download,
  Search,
  Filter,
  ClipboardList,
  CheckCircle,
  Clock,
  XCircle,
  TrendingUp,
  Eye,
} from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const STATUS_OPTIONS = ['Pending', 'Processing', 'Completed', 'Cancelled'];

const STATUS_CLASS_MAP = {
  Pending: 'status-pending',
  Processing: 'status-processing',
  Completed: 'status-completed',
  Cancelled: 'status-cancelled',
};

function formatDate(dateStr) {
  if (!dateStr) return '-';
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
}

function formatDatetime(dateStr) {
  if (!dateStr) return '-';
  return new Date(dateStr).toLocaleString('id-ID', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

function StatCard({ value, label, color, icon }) {
  return (
    <div className={`stat-card ${color}`}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div className="label">{label}</div>
          <div className="value">{value}</div>
        </div>
        <div style={{ color: 'var(--color-text-muted)', opacity: 0.4 }}>{icon}</div>
      </div>
    </div>
  );
}

function OrderDetailModal({ order, onClose }) {
  if (!order) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 520, textAlign: 'left' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{ fontSize: '1.3rem' }}>Detail Pesanan #{order.id}</h2>
          <button className="btn btn-ghost btn-sm" onClick={onClose} id="close-detail-btn">✕</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[
            ['Nama Pemesan', order.name],
            ['Alamat', order.address],
            ['Jumlah Porsi', `${order.quantity} porsi`],
            ['Tanggal Pengiriman', formatDate(order.delivery_date)],
            ['Tanggal Dipesan', formatDatetime(order.created_at)],
            ['Status', <span key="s" className={`status-badge ${STATUS_CLASS_MAP[order.status] || ''}`}>{order.status}</span>],
            ['Catatan Umum', order.notes || '-'],
            ['Catatan Khusus', order.special_notes || '-'],
          ].map(([key, val]) => (
            <div key={key} style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: 12, fontSize: '0.88rem' }}>
              <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>{key}</span>
              <span>{val}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 28 }}>
          <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={onClose} id="close-detail-btn-2">
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}

function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [updatingId, setUpdatingId] = useState(null);
  const [toast, setToast] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const fetchOrders = useCallback(async (showRefreshing = false) => {
    if (showRefreshing) setRefreshing(true);
    else setLoading(true);
    setError('');
    try {
      const res = await axios.get(`${API_URL}/api/orders`);
      setOrders(res.data);
    } catch {
      setError('Gagal memuat data pesanan. Pastikan server backend berjalan.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleStatusChange = async (id, newStatus) => {
    setUpdatingId(id);
    try {
      await axios.put(`${API_URL}/api/orders/${id}/status`, { status: newStatus });
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
      );
      showToast(`Status pesanan #${id} diubah ke "${newStatus}".`);
    } catch {
      showToast('Gagal mengubah status pesanan.', 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  const downloadCSV = () => {
    const headers = ['ID', 'Nama', 'Alamat', 'Jumlah Porsi', 'Catatan', 'Catatan Khusus', 'Tanggal Pengiriman', 'Status', 'Dipesan Pada'];
    const rows = filteredOrders.map((o) => [
      o.id,
      `"${o.name}"`,
      `"${o.address}"`,
      o.quantity,
      `"${o.notes || ''}"`,
      `"${o.special_notes || ''}"`,
      formatDate(o.delivery_date),
      o.status,
      formatDatetime(o.created_at),
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `laporan-pesanan-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('Laporan CSV berhasil diunduh!');
  };

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.name.toLowerCase().includes(search.toLowerCase()) ||
      o.address.toLowerCase().includes(search.toLowerCase()) ||
      String(o.id).includes(search);
    const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === 'Pending').length,
    completed: orders.filter((o) => o.status === 'Completed').length,
    processing: orders.filter((o) => o.status === 'Processing').length,
  };

  return (
    <div className="admin-page">
      <div className="container">
        {/* Header */}
        <div className="admin-header">
          <div>
            <h1>Dashboard <span className="gradient-text">Admin</span></h1>
            <p>Kelola semua pesanan catering dari satu tempat</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              id="refresh-btn"
              className="btn btn-secondary"
              onClick={() => fetchOrders(true)}
              disabled={refreshing}
            >
              <RefreshCw size={16} style={{ animation: refreshing ? 'spin 1s linear infinite' : 'none' }} />
              {refreshing ? 'Memuat...' : 'Refresh'}
            </button>
            <button
              id="download-csv-btn"
              className="btn btn-primary"
              onClick={downloadCSV}
              disabled={filteredOrders.length === 0}
            >
              <Download size={16} />
              Unduh Laporan
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <StatCard value={stats.total} label="Total Pesanan" color="blue" icon={<ClipboardList size={28} />} />
          <StatCard value={stats.pending} label="Menunggu" color="yellow" icon={<Clock size={28} />} />
          <StatCard value={stats.processing} label="Diproses" color="orange" icon={<TrendingUp size={28} />} />
          <StatCard value={stats.completed} label="Selesai" color="green" icon={<CheckCircle size={28} />} />
        </div>

        {/* Table */}
        <div className="table-card">
          <div className="table-header">
            <h2>
              <BarChart3 size={18} style={{ display: 'inline', marginRight: 8, color: 'var(--color-primary)' }} />
              Daftar Pesanan ({filteredOrders.length})
            </h2>
            <div className="table-controls">
              <div className="search-input-wrapper">
                <Search size={14} className="search-icon" />
                <input
                  id="search-input"
                  type="text"
                  placeholder="Cari nama, alamat, ID..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <select
                id="status-filter-select"
                className="filter-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">Semua Status</option>
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <div className="spinner" style={{ width: 32, height: 32, margin: '0 auto 16px' }} />
              <p style={{ color: 'var(--color-text-muted)' }}>Memuat data pesanan...</p>
            </div>
          ) : error ? (
            <div className="empty-state">
              <div className="empty-icon">⚠️</div>
              <p style={{ color: 'var(--color-error)', marginBottom: 16 }}>{error}</p>
              <button className="btn btn-secondary" onClick={() => fetchOrders()}>Coba Lagi</button>
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <p>{orders.length === 0 ? 'Belum ada pesanan masuk.' : 'Tidak ada pesanan yang cocok dengan filter.'}</p>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Pelanggan</th>
                    <th>Alamat</th>
                    <th>Porsi</th>
                    <th>Tgl. Kirim</th>
                    <th>Tgl. Pesan</th>
                    <th>Status</th>
                    <th>Ubah Status</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order.id}>
                      <td data-label="ID">
                        <span style={{ fontWeight: 700, color: 'var(--color-primary)' }}>#{order.id}</span>
                      </td>
                      <td data-label="Pelanggan">
                        <div className="customer-name">{order.name}</div>
                      </td>
                      <td data-label="Alamat">
                        <div className="address-text" title={order.address}>{order.address}</div>
                      </td>
                      <td data-label="Porsi">
                        <span style={{ fontWeight: 600 }}>{order.quantity}</span>
                        <span style={{ color: 'var(--color-text-muted)', fontSize: '0.78rem' }}> porsi</span>
                      </td>
                      <td data-label="Tgl. Kirim">
                        <div style={{ fontWeight: 600 }}>{formatDate(order.delivery_date)}</div>
                      </td>
                      <td data-label="Tgl. Pesan">
                        <div className="customer-date">{formatDatetime(order.created_at)}</div>
                      </td>
                      <td data-label="Status">
                        <span className={`status-badge ${STATUS_CLASS_MAP[order.status] || ''}`}>
                          {order.status}
                        </span>
                      </td>
                      <td data-label="Ubah Status">
                        {updatingId === order.id ? (
                          <span className="spinner" />
                        ) : (
                          <select
                            id={`status-select-${order.id}`}
                            className="status-select"
                            value={order.status}
                            onChange={(e) => handleStatusChange(order.id, e.target.value)}
                          >
                            {STATUS_OPTIONS.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        )}
                      </td>
                      <td data-label="Aksi">
                        <button
                          id={`view-btn-${order.id}`}
                          className="btn btn-ghost btn-sm"
                          onClick={() => setSelectedOrder(order)}
                          title="Lihat detail"
                        >
                          <Eye size={14} />
                          Detail
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className="toast-container">
          <div className={`toast toast-${toast.type}`}>
            {toast.type === 'success' ? <CheckCircle size={18} /> : <XCircle size={18} />}
            {toast.message}
          </div>
        </div>
      )}

      {/* Order Detail Modal */}
      {selectedOrder && (
        <OrderDetailModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
      )}
    </div>
  );
}

export default AdminDashboard;
