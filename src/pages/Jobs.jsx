import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Upload, ShieldCheck, CheckCircle } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const openRoles = [
  {
    id: 'JOB-101',
    title: 'Certified AC & Refrigeration Technician',
    category: 'Home Services',
    area: 'Gulshan-e-Iqbal & PECHS',
    earning: 'PKR 45,000 - 75,000 / mo',
    description: 'Handle split AC installation, gas refilling, and preventive maintenance requests.',
  },
  {
    id: 'JOB-102',
    title: 'Home Nursing & Patient Care Specialist',
    category: 'Health',
    area: 'DHA & Clifton',
    earning: 'PKR 55,000 - 90,000 / mo',
    description: 'Provide in-home vitals monitoring, IV administration, and elderly post-op care.',
  },
  {
    id: 'JOB-103',
    title: 'Deep Home Cleaning & Facility Supervisor',
    category: 'Home Services',
    area: 'Nazimabad & North Nazimabad',
    earning: 'PKR 35,000 - 60,000 / mo',
    description: 'Manage residential deep cleaning, sofa shampooing, and sanitation assignments.',
  },
];

export default function Jobs() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [selectedJob, setSelectedJob] = useState(null);
  const [bio, setBio] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleApplyClick = (job) => {
    if (!user) {
      navigate('/register');
      return;
    }
    if (user.role !== 'provider') {
      alert('Only Provider accounts can apply for service jobs. Register with role "Provider".');
      return;
    }
    setSelectedJob(job);
    setBio(`Applying for ${job.title} (${job.area})`);
  };

  const handleVerificationSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert('Please upload your CNIC or trade certificate.');

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('category', selectedJob.category);
      formData.append('bio', bio);
      formData.append('document', file);

      const { data } = await api.post('/providers/apply', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setUser(data.user);
      setSelectedJob(null);
      alert('Application & verification document uploaded! Awaiting Admin approval.');
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Application failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-sky-600 bg-sky-100 px-3 py-1 rounded-full">
          Provider Careers & Opportunities
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-2">Join Sahulat as a Verified Service Provider</h1>
        <p className="text-sm text-slate-500 mt-1">
          Browse active service openings, submit your verification credentials, and start accepting live customer bookings.
        </p>
      </div>

      {/* Job Listings */}
      <div className="grid md:grid-cols-3 gap-6">
        {openRoles.map((job) => (
          <div
            key={job.id}
            className="bg-white/90 rounded-2xl p-6 border border-sky-100 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-sky-600">{job.id}</span>
                <span className="text-xs font-semibold bg-sky-50 text-sky-700 px-2.5 py-1 rounded-full">
                  {job.category}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">{job.title}</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">{job.description}</p>
              <div className="mt-4 space-y-1 text-xs text-slate-600">
                <p><strong>Service Zone:</strong> {job.area}</p>
                <p><strong>Est. Earnings:</strong> <span className="text-emerald-600 font-bold">{job.earning}</span></p>
              </div>
            </div>

            <button
              onClick={() => handleApplyClick(job)}
              className="mt-6 w-full bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold py-3 rounded-full shadow-md shadow-sky-500/20 flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Briefcase className="w-4 h-4" /> Apply & Upload Credentials
            </button>
          </div>
        ))}
      </div>

      {/* Verification Document Upload Modal */}
      {selectedJob && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-sky-100">
            <div className="flex items-center gap-2 text-sky-600 mb-1">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-xs font-bold uppercase">Provider Verification</span>
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">{selectedJob.title}</h2>
            <p className="text-xs text-slate-500 mt-1">
              Upload your CNIC or professional license for Admin verification.
            </p>

            <form onSubmit={handleVerificationSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Experience & Skills Bio</label>
                <textarea
                  rows="3"
                  required
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Verification Document (Image / PDF)
                </label>
                <label className="flex items-center justify-center gap-2 w-full py-4 px-3 border-2 border-dashed border-sky-200 rounded-xl bg-sky-50/50 text-xs font-semibold text-sky-700 cursor-pointer hover:bg-sky-50">
                  <Upload className="w-4 h-4" />
                  <span>{file ? file.name : 'Choose CNIC or Certificate File'}</span>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => setFile(e.target.files[0])}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  className="px-4 py-2 rounded-full text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-2.5 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-md cursor-pointer"
                >
                  <CheckCircle className="w-4 h-4" />
                  {loading ? 'Uploading...' : 'Submit Application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
