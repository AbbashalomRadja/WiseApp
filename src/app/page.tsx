"use client";

import { useState } from "react";
import { MessageSquare, Wallet, Clock, AlertTriangle } from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("chat");

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-teal-200">
      {/* Header */}
      <header className="flex items-center justify-between p-6 bg-white border-b border-slate-100">
        <div className="flex items-center gap-3">
          {/* Placeholder untuk round red SainsGila vector logo */}
          <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white font-bold shadow-sm">
            SG
          </div>
          <h1 className="text-xl font-bold tracking-tight">WalletWise</h1>
        </div>
        <div className="text-sm text-slate-500 font-medium">
          Daily Budget: <span className="text-teal-600 font-bold">Rp 50.000</span>
        </div>
      </header>

      <div className="max-w-2xl mx-auto p-4 md:p-6 space-y-6">
        {/* Tabs Control */}
        <div className="flex gap-2 p-1 bg-slate-200/50 rounded-lg">
          <button 
            onClick={() => setActiveTab("chat")}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md text-sm font-medium transition-all ${
              activeTab === "chat" ? "bg-white shadow-sm text-slate-900" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <MessageSquare size={16} />
            Chat Logger
          </button>
          <button 
            onClick={() => setActiveTab("impulse")}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md text-sm font-medium transition-all ${
              activeTab === "impulse" ? "bg-white shadow-sm text-slate-900" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <Clock size={16} />
            Impulse Radar
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "chat" ? (
          // --- CHAT LOGGER UI ---
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 h-[60vh] flex flex-col overflow-hidden">
            <div className="flex-1 p-4 overflow-y-auto">
              <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
                {/* Tempat untuk animasi 2D flat vector (minimalist, no outlines) */}
                <Wallet size={48} className="opacity-20 mb-2" strokeWidth={1.5} />
                <p className="text-sm font-medium text-slate-500">Belum ada pengeluaran hari ini.</p>
                <p className="text-xs text-slate-400">Ketik di bawah untuk mencatat otomatis.</p>
              </div>
            </div>
            
            <div className="p-4 bg-slate-50 border-t border-slate-100">
              <div className="flex gap-3">
                <input 
                  type="text" 
                  placeholder="Misal: Makan siang ayam geprek 25rb..." 
                  className="flex-1 px-4 py-3 bg-white rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all shadow-sm text-sm"
                />
                <button className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-xl transition-colors shadow-sm flex items-center justify-center">
                  Kirim
                </button>
              </div>
            </div>
          </div>
        ) : (
          // --- IMPULSE RADAR UI ---
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 space-y-6 h-[60vh] overflow-y-auto">
            <div className="space-y-1">
              <h2 className="text-lg font-bold">Kalkulator Beli vs Tunda</h2>
              <p className="text-sm text-slate-500">Ubah harga barang impian menjadi beban waktu kerjamu.</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700">Nama Barang</label>
                <input 
                  type="text" 
                  placeholder="Misal: Pen Tablet Baru..." 
                  className="w-full mt-1 px-4 py-3 bg-white rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 outline-none text-sm transition-all" 
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Harga (Rp)</label>
                <input 
                  type="number" 
                  placeholder="Misal: 1500000" 
                  className="w-full mt-1 px-4 py-3 bg-white rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 outline-none text-sm transition-all" 
                />
              </div>
              <button className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl transition-colors shadow-sm">
                Hitung Jam Kerja
              </button>
            </div>

            {/* Mockup Hasil Kalkulasi */}
            <div className="mt-6 p-4 bg-orange-50 border border-orange-200 rounded-xl flex gap-4 items-start">
              <AlertTriangle className="text-orange-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-orange-900">Coba Pikirkan Lagi!</p>
                <p className="text-sm text-orange-800 mt-1 leading-relaxed">
                  Kamu harus bekerja selama <span className="font-bold">48 Jam</span> (sekitar 6 hari kerja penuh) hanya untuk membeli barang ini.
                </p>
                <button className="mt-4 w-full px-4 py-2 bg-orange-500 text-white text-sm font-medium rounded-lg hover:bg-orange-600 transition-colors shadow-sm">
                  Kunci Niat Beli (Cooling-off 24 Jam)
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}