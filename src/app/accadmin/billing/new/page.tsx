'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Trash2, Save } from 'lucide-react';
import toast from 'react-hot-toast';

export default function NewInvoicePage() {
  const router = useRouter();
  const [parties, setParties] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [invoiceNo, setInvoiceNo] = useState('');
  const [partyId, setPartyId] = useState('');
  const [items, setItems] = useState([
    { productId: '', itemName: '', hsnCode: '74199990', qty: 1, weightKg: 0, unit: 'PCS', rate: 0, gstRate: 18 },
  ]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch('/api/parties').then((r) => r.json()),
      fetch('/api/products?all=true').then((r) => r.json()),
      fetch('/api/invoices/next-no').then((r) => r.json()),
    ]).then(([pList, prodList, nextObj]) => {
      if (Array.isArray(pList)) {
        setParties(pList);
        if (pList.length > 0) setPartyId(String(pList[0].id));
      }
      if (Array.isArray(prodList)) setProducts(prodList);
      if (nextObj?.nextNo) setInvoiceNo(nextObj.nextNo);
    });
  }, []);

  function selectProduct(idx: number, prodId: string) {
    const prod = products.find((p) => String(p.id) === prodId);
    const copy = [...items];
    if (prod) {
      copy[idx] = {
        ...copy[idx],
        productId: prodId,
        itemName: prod.name,
        hsnCode: prod.hsnCode || '74199990',
        unit: prod.defaultUnit || 'PCS',
        rate: Number(prod.defaultRate) || 0,
        gstRate: Number(prod.gstRate) || 18,
      };
    } else {
      copy[idx].productId = prodId;
    }
    setItems(copy);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!partyId) return toast.error('Please select a Party');
    setSaving(true);
    try {
      const res = await fetch('/api/invoices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          invoiceNo,
          partyId: Number(partyId),
          items: items.map((i) => ({
            ...i,
            productId: i.productId ? Number(i.productId) : null,
          })),
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to create bill');
      }
      toast.success('GST Bill created!');
      router.push('/accadmin/billing');
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-5xl space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Create New GST Bill</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Invoice No</label>
            <input
              type="text"
              required
              value={invoiceNo}
              onChange={(e) => setInvoiceNo(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Select Party / Customer *</label>
            <select
              value={partyId}
              onChange={(e) => setPartyId(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            >
              {parties.map((p) => (
                <option key={p.id} value={p.id}>{p.name} ({p.state})</option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-800">Bill Items</h3>
            <button
              type="button"
              onClick={() =>
                setItems([
                  ...items,
                  { productId: '', itemName: '', hsnCode: '74199990', qty: 1, weightKg: 0, unit: 'PCS', rate: 0, gstRate: 18 },
                ])
              }
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-brass"
            >
              <Plus className="w-4 h-4" /> Add Row
            </button>
          </div>

          {items.map((item, idx) => (
            <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-end bg-slate-50 p-3 rounded-xl border border-slate-200">
              <div className="sm:col-span-3">
                <label className="block text-[11px] font-semibold mb-1">Product</label>
                <select
                  value={item.productId}
                  onChange={(e) => selectProduct(idx, e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-xs"
                >
                  <option value="">Custom Item</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-3">
                <label className="block text-[11px] font-semibold mb-1">Item Name *</label>
                <input
                  type="text"
                  required
                  value={item.itemName}
                  onChange={(e) => {
                    const copy = [...items];
                    copy[idx].itemName = e.target.value;
                    setItems(copy);
                  }}
                  className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-xs"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold mb-1">Qty</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={item.qty}
                  onChange={(e) => {
                    const copy = [...items];
                    copy[idx].qty = Number(e.target.value);
                    setItems(copy);
                  }}
                  className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-xs"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold mb-1">Rate (₹)</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={item.rate}
                  onChange={(e) => {
                    const copy = [...items];
                    copy[idx].rate = Number(e.target.value);
                    setItems(copy);
                  }}
                  className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-xs"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="block text-[11px] font-semibold mb-1">GST%</label>
                <input
                  type="number"
                  value={item.gstRate}
                  onChange={(e) => {
                    const copy = [...items];
                    copy[idx].gstRate = Number(e.target.value);
                    setItems(copy);
                  }}
                  className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-xs"
                />
              </div>
              <div className="sm:col-span-1 text-right">
                {items.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setItems(items.filter((_, i) => i !== idx))}
                    className="text-red-500 p-1.5"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-brass hover:bg-brand-brass-dark text-white font-semibold px-6 py-2.5 text-sm"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Generating Bill...' : 'Save & Generate Bill'}</span>
        </button>
      </form>
    </div>
  );
}
