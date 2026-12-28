'use client';

import React, { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<any[]>([]);

  async function load() {
    const res = await fetch('/api/inquiries');
    if (res.ok) setInquiries(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  async function updateStatus(id: number, status: string) {
    const res = await fetch(`/api/inquiries/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      toast.success('Status updated');
      load();
    }
  }

  async function remove(id: number) {
    if (!confirm('Delete this inquiry?')) return;
    const res = await fetch(`/api/inquiries/${id}`, { method: 'DELETE' });
    if (res.ok) {
      toast.success('Deleted');
      load();
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Website Inquiries</h1>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-sm">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-600">
            <tr>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Message</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {inquiries.map((inq) => (
              <tr key={inq.id}>
                <td className="px-4 py-3 text-xs text-slate-500">
                  {new Date(inq.createdAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  <div className="font-semibold text-slate-900">{inq.name}</div>
                  <div className="text-xs text-slate-500">{inq.phone} • {inq.email}</div>
                </td>
                <td className="px-4 py-3 text-xs font-medium text-brand-brass">
                  {inq.productName || 'General'}
                </td>
                <td className="px-4 py-3 text-xs text-slate-600 max-w-xs">
                  {inq.message}
                </td>
                <td className="px-4 py-3">
                  <select
                    value={inq.status}
                    onChange={(e) => updateStatus(inq.id, e.target.value)}
                    className="rounded-lg border border-slate-300 px-2 py-1 text-xs"
                  >
                    <option value="NEW">NEW</option>
                    <option value="CONTACTED">CONTACTED</option>
                    <option value="CLOSED">CLOSED</option>
                  </select>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => remove(inq.id)}
                    className="text-red-500 hover:text-red-700 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {inquiries.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-400">
                  No inquiries yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
