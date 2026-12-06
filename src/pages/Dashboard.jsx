import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Wallet, Receipt, PlusCircle, Check, X, Search } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user, setUser, socket } = useAuth();
  const [bookings, setBookings] = useState([]);
const [messages, setMessages] = useState([]);


  const [providers, setProviders] = useState([]);
  const [stats, setStats] = useState(null);
  const [filterStatus, setFilterStatus] = useState('');
  const [searchTracking, setSearchTracking] = useState('');
  const [newService, setNewService] = useState({ title: '', category: 'Home Services', description: '', price: '' });
  const [showServiceForm, setShowServiceForm] = useState(false);

  const loadData = async () => {
    try {
      const params = {};
      if (filterStatus) params.status = filterStatus;
      if (searchTracking) params.trackingNumber = searchTracking;

      const { data: bookingData } = await api.get('/bookings', { params });
      setBookings(bookingData);

            if (user.role === 'admin') {
        const [{ data: provData }, { data: statData }, { data: msgData }] = await Promise.all([
          api.get('/providers'),
          api.get('/admin/stats'),
          api.get('/contact'),
        ]);
        setProviders(provData);
        setStats(statData);
        setMessages(msgData);
      }

    } catch (err) {
      console.error('Dashboard load error', err);
    }
  };

  useEffect(() => {
    if (user) loadData();
  }, [user, filterStatus, searchTracking]);

  useEffect(() => {
    if (!socket) return;
    const handleLiveUpdate = () => loadData();
    socket.on('new_booking_alert', handleLiveUpdate);
    socket.on('booking_status_updated', handleLiveUpdate);
    return () => {
      socket.off('new_booking_alert', handleLiveUpdate);
      socket.off('booking_status_updated', handleLiveUpdate);
    };
  }, [socket, filterStatus, searchTracking]);

  const handleStatusChange = async (bookingId, status) => {
    try {
      await api.patch(`/bookings/${bookingId}/status`, { status });
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Status update failed');
    }
  };

  const handleWalletPay = async (booking) => {
    try {
      const idempotencyKey = `PAY-${booking._id}-${user._id}`;
      const { data } = await api.post('/payments/pay', {
        bookingId: booking._id,
        idempotencyKey,
      });
      if (data.walletBalance !== undefined) {
        setUser({ ...user, walletBalance: data.walletBalance });
      }
      alert(data.message);
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Payment failed');
    }
  };

  const handleVerifyProvider = async (providerId, statous) => {
    try {
      await api.patch(`/providers/${providerId}/verify`, { status });
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Verification failed');
    }
  };

  const handleCreateService = async (e) => {
    e.preventDefault();
    try {
      await api.post('/services', newService);
      setShowServiceForm(false);
      setNewService({ title: '', category: 'Home Services', description: '', price: '' });
      alert('New service published!');
    } catch (err) {
      alert(err.response?.data?.message || 'Could not create service');
    }
  };

  if (!user) return null;
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-white/90 rounded-3xl p-6 border border-sky-100 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600 bg-sky-50 px-3 py-1 rounded-full">
            {user.role} Workspace
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1.5">Welcome, {user.name}</h1>
          <p className="text-xs text-slate-500">Area: {user.area} • Real-Time Sync Active</p>
        </div>

        <div className="flex items-center gap-3">
          {user.role === 'customer' && (
            <Link
              to="/services"
              className="bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold px-5 py-2.5 rounded-full shadow-md transition"
            >
              + Book New Service
            </Link>
          )}
          {user.role === 'provider' && (
            <>
              <span
                className={`text-xs font-bold px-3 py-1.5 rounded-full border ${
                  user.providerProfile?.verificationStatus === 'verified'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-amber-50 text-amber-700 border-amber-200'
                }`}
              >
                Status: {user.providerProfile?.verificationStatus || 'unsubmitted'}
              </span>
              {user.providerProfile?.verificationStatus === 'verified' ? (
                <button
                  onClick={() => setShowServiceForm(!showServiceForm)}
                  className="bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold px-4 py-2.5 rounded-full flex items-center gap-1.5 cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4" /> Publish Service
                </button>
              ) : (
                <Link
                  to="/jobs"
                  className="bg-sky-500 text-white text-xs font-semibold px-4 py-2.5 rounded-full"
                >
                  Complete Verification
                </Link>
              )}
            </>
          )}
        </div>
      </div>

      {/* Provider New Service Form */}
      {showServiceForm && (
        <form onSubmit={handleCreateService} className="bg-white rounded-2xl p-6 border border-sky-200 shadow-md grid sm:grid-cols-4 gap-4">
          <input
            type="text"
            required
            placeholder="Service Title"
            value={newService.title}
            onChange={(e) => setNewService({ ...newService, title: e.target.value })}
            className="px-3 py-2 rounded-xl border border-slate-200 text-sm"
          />
          <select
            value={newService.category}
            onChange={(e) => setNewService({ ...newService, category: e.target.value })}
            className="px-3 py-2 rounded-xl border border-slate-200 text-sm"
          >
            <option value="Home Services">Home Services</option>
            <option value="Health">Health</option>
          </select>
          <input
            type="number"
            required
            placeholder="Price (PKR)"
            value={newService.price}
            onChange={(e) => setNewService({ ...newService, price: e.target.value })}
            className="px-3 py-2 rounded-xl border border-slate-200 text-sm"
          />
          <button type="submit" className="bg-sky-500 text-white rounded-xl text-xs font-bold py-2 cursor-pointer">
            Save Service
          </button>
        </form>
      )}

      {/* ADMIN ANALYTICS & PROVIDER VERIFICATION */}
      {user.role === 'admin' && stats && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-5 border border-sky-100 shadow-2xs">
              <p className="text-xs text-slate-500">Simulated Revenue</p>
              <p className="text-2xl font-extrabold text-sky-600 mt-1">
                PKR {stats.totalRevenue?.toLocaleString()}
              </p>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-sky-100 shadow-2xs">
              <p className="text-xs text-slate-500">Total Bookings</p>
              <p className="text-2xl font-extrabold text-slate-900 mt-1">{bookings.length}</p>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-sky-100 shadow-2xs">
              <p className="text-xs text-slate-500">Paid Transactions</p>
              <p className="text-2xl font-extrabold text-emerald-600 mt-1">{stats.paidBookingsCount}</p>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-sky-100 shadow-2xs">
              <p className="text-xs text-slate-500">Registered Providers</p>
              <p className="text-2xl font-extrabold text-indigo-600 mt-1">{providers.length}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl p-5 border border-sky-100">
              <h3 className="text-xs font-bold uppercase text-slate-500 mb-3">Bookings by Status</h3>
              {stats.byStatus.map((s) => (
                <div key={s._id} className="flex justify-between text-xs py-1 border-b border-slate-50">
                  <span className="font-medium">{s._id}</span>
                  <span className="font-bold text-sky-600">{s.count}</span>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-2xl p-5 border border-sky-100">
              <h3 className="text-xs font-bold uppercase text-slate-500 mb-3">Bookings by Category</h3>
              {stats.byCategory.map((c) => (
                <div key={c._id} className="flex justify-between text-xs py-1 border-b border-slate-50">
                  <span className="font-medium">{c._id}</span>
                  <span className="font-bold text-sky-600">{c.count} (PKR {c.revenue})</span>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-2xl p-5 border border-sky-100">
              <h3 className="text-xs font-bold uppercase text-slate-500 mb-3">Bookings by Area</h3>
              {stats.byArea.map((a) => (
                <div key={a._id} className="flex justify-between text-xs py-1 border-b border-slate-50">
                  <span className="font-medium">{a._id}</span>
                  <span className="font-bold text-sky-600">{a.count}</span>
                </div>
              ))}
            </div>
          </div>

                   {/* Provider Verification Queue */}
          <div className="bg-white rounded-3xl p-6 border border-sky-100 shadow-xs overflow-x-auto">
            <h2 className="text-lg font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-sky-500" /> Provider Verification Management
            </h2>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 uppercase">
                  <th className="py-2.5">Provider</th>
                  <th className="py-2.5">Category</th>
                  <th className="py-2.5">Document</th>
                  <th className="py-2.5">Status</th>
                  <th className="py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {providers.map((p) => (
                  <tr key={p._id}>
                    <td className="py-3 font-bold text-slate-800">
                      {p.name} <span className="font-normal text-slate-400">({p.area})</span>
                    </td>
                    <td className="py-3">{p.providerProfile?.category || 'General'}</td>
                    <td className="py-3">
                      {p.providerProfile?.documentUrl ? (
                        <a
                          href={p.providerProfile.documentUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sky-600 underline font-semibold"
                        >
                          View Doc
                        </a>
                      ) : (
                        'No file'
                      )}
                    </td>
                    <td className="py-3">
                      <span
                        className={`px-2.5 py-1 rounded-full font-semibold ${
                          p.providerProfile?.verificationStatus === 'verified'
                            ? 'bg-emerald-50 text-emerald-700'
                            : p.providerProfile?.verificationStatus === 'rejected'
                            ? 'bg-red-50 text-red-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {p.providerProfile?.verificationStatus}
                      </span>
                    </td>
                    <td className="py-3 text-right space-x-2">
                      <button
                        onClick={() => handleVerifyProvider(p._id, 'verified')}
                        className="inline-flex items-center gap-1 bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1 rounded-full font-semibold cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" /> Verify
                      </button>
                      <button
                        onClick={() => handleVerifyProvider(p._id, 'rejected')}
                        className="inline-flex items-center gap-1 bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1 rounded-full font-semibold cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" /> Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Customer Support Inquiries */}
          <div className="bg-white rounded-3xl p-6 border border-sky-100 shadow-xs">
            <h2 className="text-lg font-extrabold text-slate-900 mb-4">
              Customer Support Inquiries ({messages.length})
            </h2>
            {messages.length === 0 ? (
              <p className="text-xs text-slate-400">No support inquiries received yet.</p>
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                {messages.map((m) => (
                  <div key={m._id} className="p-4 rounded-2xl bg-sky-50/50 border border-sky-100 text-xs space-y-1">
                    <div className="flex justify-between font-bold text-slate-800">
                      <span>{m.name} ({m.email})</span>
                      <span className="text-slate-400 font-normal">
                        {new Date(m.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    {m.subject && <p className="text-sky-700 font-semibold">Subject: {m.subject}</p>}
                    <p className="text-slate-600 pt-1">{m.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      

      {/* BOOKINGS & LIVE LIFECYCLE LIST */}
      <div className="bg-white/90 rounded-3xl p-6 border border-sky-100 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h2 className="text-lg font-extrabold text-slate-900">
            {user.role === 'admin' ? 'All Platform Bookings' : 'Live Bookings & Status Tracking'}
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search SH-2026-..."
                value={searchTracking}
                onChange={(e) => setSearchTracking(e.target.value)}
                className="pl-8 pr-3 py-1.5 rounded-full border border-slate-200 text-xs"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-1.5 rounded-full border border-slate-200 text-xs"
            >
              <option value="">All Statuses</option>
              {['Requested', 'Accepted', 'On the way', 'In Progress', 'Completed', 'Cancelled'].map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {bookings.length === 0 ? (
          <p className="text-center text-xs text-slate-400 py-10">No bookings found.</p>
        ) : (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div key={b._id} className="p-5 rounded-2xl border border-slate-100 bg-slate-50/50 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-sky-600">{b.trackingNumber}</span>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800">
                        {b.currentStatus}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mt-1">{b.service?.title}</h3>
                    <p className="text-xs text-slate-500">
                      Customer: <strong>{b.customer?.name}</strong> • Provider: <strong>{b.provider?.name}</strong> • {b.area}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-extrabold text-slate-800 mr-2">PKR {b.amount}</span>

                    {user.role === 'customer' && b.paymentStatus === 'unpaid' && b.currentStatus !== 'Cancelled' && (
                      <button
                        onClick={() => handleWalletPay(b)}
                        className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <Wallet className="w-3.5 h-3.5" /> Pay via Wallet
                      </button>
                    )}

                    {b.paymentStatus === 'paid' && (
                      <Link
                        to={`/receipt/${b._id}`}
                        className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1"
                      >
                        <Receipt className="w-3.5 h-3.5" /> View Receipt
                      </Link>
                    )}

                    {user.role === 'customer' && b.currentStatus === 'Requested' && (
                      <button
                        onClick={() => handleStatusChange(b._id, 'Cancelled')}
                        className="bg-red-50 text-red-600 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer"
                      >
                        Cancel
                      </button>
                    )}

                    {user.role === 'provider' && !['Completed', 'Cancelled'].includes(b.currentStatus) && (
                      <div className="flex gap-1.5">
                        {b.currentStatus === 'Requested' && (
                          <button
                            onClick={() => handleStatusChange(b._id, 'Accepted')}
                            className="bg-sky-500 text-white px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer"
                          >
                            Accept Job
                          </button>
                        )}
                        {b.currentStatus === 'Accepted' && (
                          <button
                            onClick={() => handleStatusChange(b._id, 'On the way')}
                            className="bg-amber-500 text-white px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer"
                          >
                            Mark On the way
                          </button>
                        )}
                        {b.currentStatus === 'On the way' && (
                          <button
                            onClick={() => handleStatusChange(b._id, 'In Progress')}
                            className="bg-indigo-500 text-white px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer"
                          >
                            Start Work
                          </button>
                        )}
                        {b.currentStatus === 'In Progress' && (
                          <button
                            onClick={() => handleStatusChange(b._id, 'Completed')}
                            className="bg-emerald-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer"
                          >
                            Complete Job
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Immutable Status History Timeline */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200/60">
                  {b.statusHistory?.map((h, i) => (
                    <span
                      key={i}
                      className="text-[11px] bg-white border border-slate-200 px-2.5 py-1 rounded-lg text-slate-600"
                    >
                      <strong>{h.status}</strong> •{' '}
                      {new Date(h.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
