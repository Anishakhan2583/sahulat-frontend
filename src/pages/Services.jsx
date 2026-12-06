import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ShieldCheck, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Services() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [services, setServices] = useState([]);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [selectedService, setSelectedService] = useState(null);
  const [bookingForm, setBookingForm] = useState({ scheduledDate: '', address: '', area: 'Gulshan-e-Iqbal' });
  const [submitting, setSubmitting] = useState(false);

  const fetchServices = async () => {
    try {
      const params = {};
      if (category) params.category = category;
      if (search) params.search = search;
      const { data } = await api.get('/services', { params });
      setServices(data);
    } catch (err) {
      console.error('Error loading services', err);
    }
  };

  useEffect(() => {
    fetchServices();
  }, [category, search]);

  const handleBookClick = (service) => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (user.role !== 'customer') {
      alert('Please sign in with a Customer account to book services.');
      return;
    }
    setSelectedService(service);
    setBookingForm({
      scheduledDate: new Date(Date.now() + 86400000).toISOString().slice(0, 16),
      address: '',
      area: service.area || 'Gulshan-e-Iqbal',
    });
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/bookings', {
        serviceId: selectedService._id,
        ...bookingForm,
      });
      setSelectedService(null);
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Booking failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600 bg-sky-100 px-3 py-1 rounded-full">
            Service Catalog
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 mt-2">Explore Home & Health Services</h1>
          <p className="text-sm text-slate-500 mt-1">
            Book cleaning, AC maintenance, electrical management, and home healthcare from verified experts.
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search services..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 rounded-full bg-white border border-slate-200 text-sm focus:outline-none focus:border-sky-500"
            />
          </div>
          {['', 'Home Services', 'Health'].map((cat) => (
            <button
              key={cat || 'All'}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                category === cat
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-sky-300'
              }`}
            >
              {cat || 'All Categories'}
            </button>
          ))}
        </div>
      </div>

      {/* Service Cards Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((srv) => (
          <div
            key={srv._id}
            className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-sky-100 shadow-sm hover:shadow-xl hover:shadow-sky-500/10 transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold bg-sky-50 text-sky-700 px-3 py-1 rounded-full border border-sky-100">
                  {srv.category}
                </span>
                {srv.provider?.providerProfile?.verificationStatus === 'verified' && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified
                  </span>
                )}
              </div>

              <h3 className="text-lg font-bold text-slate-900">{srv.title}</h3>
              <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">{srv.description}</p>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>Provider: <strong className="text-slate-700">{srv.provider?.name}</strong></span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-sky-500" /> {srv.area}
                </span>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-slate-400">Starting at</p>
                <p className="text-lg font-extrabold text-sky-600">PKR {srv.price?.toLocaleString()}</p>
              </div>
              <button
                onClick={() => handleBookClick(srv)}
                className="bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold px-5 py-2.5 rounded-full shadow-md shadow-sky-500/20 transition cursor-pointer"
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {selectedService && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-sky-100">
            <h2 className="text-xl font-extrabold text-slate-900">Confirm Service Booking</h2>
            <p className="text-xs text-slate-500 mt-1">
              {selectedService.title} — <strong>PKR {selectedService.price}</strong>
            </p>

            <form onSubmit={handleBookingSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Scheduled Date & Time</label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="datetime-local"
                    required
                    value={bookingForm.scheduledDate}
                    onChange={(e) => setBookingForm({ ...bookingForm, scheduledDate: e.target.value })}
                    className="w-full pl-10 pr-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Area / Neighborhood</label>
                <select
                  value={bookingForm.area}
                  onChange={(e) => setBookingForm({ ...bookingForm, area: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                >
                  {['Gulshan-e-Iqbal', 'DHA', 'Clifton', 'PECHS', 'Nazimabad', 'North Nazimabad'].map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Complete Street Address</label>
                <input
                  type="text"
                  required
                  placeholder="House #, Street, Block..."
                  value={bookingForm.address}
                  onChange={(e) => setBookingForm({ ...bookingForm, address: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-4 py-2 rounded-full text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-2.5 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-md cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {submitting ? 'Booking...' : 'Confirm Booking'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
