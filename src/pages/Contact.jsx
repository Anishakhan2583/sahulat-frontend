import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import api from '../api/axios';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/contact', form);
      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-bold uppercase tracking-wider text-sky-600 bg-sky-100 px-3 py-1 rounded-full">
          24/7 Support Desk
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-2">Get in Touch with Sahulat</h1>
        <p className="text-sm text-slate-500 mt-1">
          Have questions about bookings, provider verification, or wallet receipts? Our team is ready to help.
        </p>
      </div>

      <div className="grid md:grid-cols-12 gap-8">
        <div className="md:col-span-5 space-y-4">
          <div className="bg-white/90 rounded-2xl p-6 border border-sky-100 shadow-xs flex items-start gap-4">
            <div className="p-3 rounded-xl bg-sky-50 text-sky-600">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Headquarters</h3>
              <p className="text-xs text-slate-500 mt-1">Shahrah-e-Faisal, PECHS Block 6, Karachi, Pakistan</p>
            </div>
          </div>

          <div className="bg-white/90 rounded-2xl p-6 border border-sky-100 shadow-xs flex items-start gap-4">
            <div className="p-3 rounded-xl bg-sky-50 text-sky-600">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Helpline</h3>
              <p className="text-xs text-slate-500 mt-1">+92 (21) 111-724-852 (Mon – Sun, 8 AM – 11 PM)</p>
            </div>
          </div>

          <div className="bg-white/90 rounded-2xl p-6 border border-sky-100 shadow-xs flex items-start gap-4">
            <div className="p-3 rounded-xl bg-sky-50 text-sky-600">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Email Support</h3>
              <p className="text-xs text-slate-500 mt-1">support@sahulat.pk</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-7 bg-white/90 rounded-3xl p-8 border border-sky-100 shadow-sm">
          {sent ? (
            <div className="text-center py-12 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
              <h3 className="text-xl font-bold text-slate-900">Message Saved & Sent to Admin!</h3>
              <p className="text-xs text-slate-500">Your inquiry is now logged in our support database.</p>
              <button
                onClick={() => setSent(false)}
                className="mt-4 bg-sky-500 text-white px-5 py-2 rounded-full text-xs font-semibold cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Subject / Tracking ID (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g., Inquiry regarding SH-2026-0001"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Message</label>
                <textarea
                  rows="4"
                  required
                  placeholder="How can we assist you?"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-full text-xs font-semibold flex items-center gap-2 shadow-md shadow-sky-500/20 cursor-pointer"
              >
                <Send className="w-4 h-4" /> {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
