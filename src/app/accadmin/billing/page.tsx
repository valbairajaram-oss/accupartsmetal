'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Plus, Download, Printer, Trash2, Eye, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { generatePdfFromElement } from '@/lib/pdfGenerator';

export default function AdminBillingPage() {
  const [invoices, setInvoices] = useState<any[]>([]);
  const [setting, setSetting] = useState<any>(null);
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  const pdfRef = useRef<HTMLDivElement>(null);

  async function load() {
    const [invRes, setRes] = await Promise.all([
      fetch('/api/invoices'),
      fetch('/api/settings'),
    ]);
    if (invRes.ok) setInvoices(await invRes.json());
    if (setRes.ok) setSetting(await setRes.json());
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDownloadPdf(inv: any) {
    setSelectedInvoice(inv);
    setTimeout(async () => {
      if (!pdfRef.current) return;
      try {
        const res = await generatePdfFromElement(
          pdfRef.current,
          `${inv.invoiceNo.replace(/\//g, '-')}.pdf`
        );
        res.download();
        toast.success('PDF Bill downloaded!');
      } catch {
        toast.error('Failed to generate PDF');
      }
    }, 150);
  }

  async function remove(id: number) {
    if (!confirm('Delete this invoice?')) return;
    const res = await fetch(`/api/invoices/${id}`, { method: 'DELETE' });
    if (res.ok) {
      toast.success('Invoice deleted');
      load();
    }
  }

  return (
    <div className="space-y-6">
      <div className="no-print flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">GST Billing & PDF Bills</h1>
          <p className="text-xs text-slate-500">
            Create GST invoices and download/print A4 PDF Bills
          </p>
        </div>
        <Link
          href="/accadmin/billing/new"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-brass hover:bg-brand-brass-dark text-white text-sm font-semibold px-4 py-2.5"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Bill</span>
        </Link>
      </div>

      <div className="no-print bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-sm">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-600">
            <tr>
              <th className="px-4 py-3">Invoice No</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Party / Customer</th>
              <th className="px-4 py-3">GST Type</th>
              <th className="px-4 py-3">Grand Total</th>
              <th className="px-4 py-3 text-right">PDF / Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {invoices.map((inv) => (
              <tr key={inv.id}>
                <td className="px-4 py-3 font-bold text-slate-900">{inv.invoiceNo}</td>
                <td className="px-4 py-3 text-xs text-slate-500">
                  {new Date(inv.invoiceDate).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 font-medium text-slate-800">{inv.party?.name}</td>
                <td className="px-4 py-3 text-xs">{inv.gstType}</td>
                <td className="px-4 py-3 font-bold text-emerald-700">
                  ₹{Number(inv.grandTotal).toLocaleString('en-IN')}
                </td>
                <td className="px-4 py-3 text-right space-x-2">
                  <button
                    onClick={() => setSelectedInvoice(inv)}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-100 hover:bg-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Preview</span>
                  </button>
                  <button
                    onClick={() => handleDownloadPdf(inv)}
                    className="inline-flex items-center gap-1 rounded-lg bg-brand-brass hover:bg-brand-brass-dark px-2.5 py-1 text-xs font-semibold text-white"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>PDF Bill</span>
                  </button>
                  <button
                    onClick={() => remove(inv.id)}
                    className="inline-flex items-center text-red-500 hover:text-red-700 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {invoices.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-400">
                  No bills created yet. Click &quot;Create New Bill&quot; to generate your first PDF Bill.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* A4 PDF Bill Preview Modal */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 overflow-y-auto p-4 flex justify-center">
          <div className="w-full max-w-[820px] space-y-3 my-4">
            <div className="no-print flex items-center justify-between bg-slate-900 text-white px-5 py-3 rounded-xl">
              <span className="font-bold text-sm">
                Tax Invoice Preview — {selectedInvoice.invoiceNo}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDownloadPdf(selectedInvoice)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-brand-brass px-3 py-1.5 text-xs font-semibold"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </button>
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-700 px-3 py-1.5 text-xs font-semibold"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>
                <button
                  onClick={() => setSelectedInvoice(null)}
                  className="p-1.5 rounded-lg hover:bg-slate-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* A4 Printable Invoice Sheet */}
            <div
              ref={pdfRef}
              className="bg-white p-8 rounded-xl shadow-2xl text-slate-900 text-xs border border-slate-300"
            >
              <div className="flex justify-between items-start border-b-2 border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-bold uppercase text-slate-900">
                    {setting?.companyName || 'Accuparts Metal Industries'}
                  </h2>
                  <p className="text-slate-600 max-w-md mt-1">{setting?.address}</p>
                  <p className="mt-1 font-semibold">
                    Phone: {setting?.phone} | Email: {setting?.email}
                  </p>
                  {setting?.gstin && (
                    <p className="font-bold mt-0.5">GSTIN: {setting.gstin}</p>
                  )}
                </div>
                <div className="text-right">
                  <span className="inline-block bg-slate-900 text-white font-bold px-3 py-1 text-xs uppercase">
                    Tax Invoice
                  </span>
                  <p className="mt-2 font-bold text-sm">{selectedInvoice.invoiceNo}</p>
                  <p className="text-slate-600">
                    Date: {new Date(selectedInvoice.invoiceDate).toLocaleDateString('en-IN')}
                  </p>
                </div>
              </div>

              {/* Buyer Info */}
              <div className="mt-4 p-3 bg-slate-50 border border-slate-200 rounded">
                <div className="font-bold text-slate-700 uppercase text-[11px]">Billed To:</div>
                <div className="font-bold text-sm mt-0.5">{selectedInvoice.party?.name}</div>
                {selectedInvoice.party?.address && (
                  <div className="text-slate-600">{selectedInvoice.party.address}</div>
                )}
                <div className="mt-1">
                  State: <strong>{selectedInvoice.party?.state}</strong>
                  {selectedInvoice.party?.gstin && (
                    <> | GSTIN: <strong>{selectedInvoice.party.gstin}</strong></>
                  )}
                </div>
              </div>

              {/* Items Table */}
              <table className="w-full mt-4 border-collapse border border-slate-300">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="border border-slate-300 px-2 py-2 text-left">#</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Item Description</th>
                    <th className="border border-slate-300 px-2 py-2">HSN</th>
                    <th className="border border-slate-300 px-2 py-2 text-right">Qty</th>
                    <th className="border border-slate-300 px-2 py-2">Unit</th>
                    <th className="border border-slate-300 px-2 py-2 text-right">Rate</th>
                    <th className="border border-slate-300 px-2 py-2 text-right">GST %</th>
                    <th className="border border-slate-300 px-2 py-2 text-right">Total (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedInvoice.items?.map((item: any, idx: number) => (
                    <tr key={item.id || idx}>
                      <td className="border border-slate-300 px-2 py-2">{idx + 1}</td>
                      <td className="border border-slate-300 px-2 py-2 font-semibold">{item.itemName}</td>
                      <td className="border border-slate-300 px-2 py-2 text-center">{item.hsnCode}</td>
                      <td className="border border-slate-300 px-2 py-2 text-right">{Number(item.qty)}</td>
                      <td className="border border-slate-300 px-2 py-2 text-center">{item.unit}</td>
                      <td className="border border-slate-300 px-2 py-2 text-right">₹{Number(item.rate).toFixed(2)}</td>
                      <td className="border border-slate-300 px-2 py-2 text-right">{Number(item.gstRate)}%</td>
                      <td className="border border-slate-300 px-2 py-2 text-right font-semibold">
                        ₹{Number(item.totalAmt).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Totals */}
              <div className="mt-4 grid grid-cols-2 gap-6 items-start">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded">
                  <div className="text-[11px] font-bold text-slate-600 uppercase">Amount in Words:</div>
                  <div className="font-semibold mt-1">{selectedInvoice.amountInWords}</div>
                </div>
                <div className="space-y-1.5 text-right">
                  <div className="flex justify-between">
                    <span>Taxable Subtotal:</span>
                    <span>₹{Number(selectedInvoice.subtotal).toFixed(2)}</span>
                  </div>
                  {Number(selectedInvoice.cgstAmt) > 0 && (
                    <>
                      <div className="flex justify-between">
                        <span>CGST:</span>
                        <span>₹{Number(selectedInvoice.cgstAmt).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>SGST:</span>
                        <span>₹{Number(selectedInvoice.sgstAmt).toFixed(2)}</span>
                      </div>
                    </>
                  )}
                  {Number(selectedInvoice.igstAmt) > 0 && (
                    <div className="flex justify-between">
                      <span>IGST:</span>
                      <span>₹{Number(selectedInvoice.igstAmt).toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Round Off:</span>
                    <span>₹{Number(selectedInvoice.roundOff).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-t-2 border-slate-800 pt-1.5 text-base font-bold">
                    <span>Grand Total:</span>
                    <span>₹{Number(selectedInvoice.grandTotal).toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-4 border-t border-slate-300 flex justify-between items-end">
                <div className="text-[11px] text-slate-500">
                  Subject to Jamnagar Jurisdiction.
                </div>
                <div className="text-right">
                  <div className="font-bold">For {setting?.companyName || 'Accuparts Metal Industries'}</div>
                  <div className="mt-8 text-[11px] text-slate-500">Authorized Signatory</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
