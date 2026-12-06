import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Printer, ArrowLeft } from 'lucide-react';
import api from '../api/axios';

export default function ReceiptPage() {
  const { bookingId } = useParams();
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    api.get(`/payments/receipt/${bookingId}`).then(({ data }) => setReceipt(data));
  }, [bookingId]);

  if (!receipt) {
    return <div className="text-center py-20 text-sm text-slate-500">Loading payment receipt...</div>;
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl p-8 border border-sky-100 shadow-xl space-y-6">
        <div className="text-center space-y-2 border-b border-slate-100 pb-6">
          <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
          <h1 className="text-2xl font-extrabold text-slate-900">Sahulat Payment Receipt</h1>
          <p className="text-xs font-mono text-sky-600 font-bold">{receipt.receiptNumber}</p>
        </div>

        <div className="space-y-3 text-xs">
          <div className="flex justify-between">
            <span className="text-slate-400">Tracking Number</span>
            <span className="font-mono font-bold text-slate-800">{receipt.booking?.trackingNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Service</span>
            <span className="font-bold text-slate-800">{receipt.booking?.service?.title}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Customer</span>
            <span className="font-semibold text-slate-800">{receipt.customer?.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Service Provider</span>
            <span className="font-semibold text-slate-800">{receipt.provider?.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Payment Method</span>
            <span className="font-semibold text-sky-600">Sahulat Wallet (Verified)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Date & Time</span>
            <span className="text-slate-700">{new Date(receipt.createdAt).toLocaleString()}</span>
          </div>
        </div>

        <div className="bg-sky-50 rounded-2xl p-4 flex items-center justify-between">
          <span className="text-xs font-bold text-sky-900">Total Paid Amount</span>
          <span className="text-xl font-extrabold text-sky-600">PKR {receipt.amount?.toLocaleString()}</span>
        </div>

        <div className="flex items-center justify-between pt-2">
          <Link to="/dashboard" className="text-xs font-semibold text-slate-500 hover:text-sky-600 flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
          <button
            onClick={() => window.print()}
            className="bg-sky-500 text-white px-5 py-2.5 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" /> Print Receipt
          </button>
        </div>
      </div>
    </div>
  );
}
