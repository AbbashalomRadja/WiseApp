"use client";

import { useState, useEffect } from "react";
import { MessageSquare, Wallet, Clock, AlertTriangle, Loader2, Send } from "lucide-react";
import { supabase } from "../lib/supabase";

type Transaction = {
  id?: string;
  amount: number;
  category: string;
  type: string;
  item_name: string;
};

export default function Home() {
  const [activeTab, setActiveTab] = useState("chat");
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // 1. Ambil data dari Supabase saat aplikasi pertama kali dibuka
  useEffect(() => {
    const fetchTransactions = async () => {
      const { data, error } = await supabase
        .from("transactions")
        .select("*")
        .order("created_at", { ascending: true });
      
      if (data) setTransactions(data);
      if (error) console.error("Gagal memuat data:", error);
    };
    fetchTransactions();
  }, []);

  // 2. Fungsi memproses teks via AI lalu menyimpannya ke Supabase
  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    setIsLoading(true);
    try {
      // Step A: Tanya AI (Gemini)
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputText }),
      });

      if (!res.ok) throw new Error("Gagal parsing data dari AI");
      const parsedData: Transaction = await res.json();
      
      // Step B: Simpan hasil AI ke Supabase
      const { data: insertedData, error: dbError } = await supabase
        .from("transactions")
        .insert([
          {
            amount: parsedData.amount,
            category: parsedData.category,
            type: parsedData.type,
            item_name: parsedData.item_name,
          }
        ])
        .select();

      if (dbError) throw dbError;

      // Step C: Update tampilan layar
      if (insertedData) {
        setTransactions((prev) => [...prev, insertedData[0]]);
      }
      setInputText("");
    } catch (error) {
      console.error(error);
      alert("Waduh, sistem gagal mencatat. Coba gunakan kalimat yang lebih rapi.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSendMessage();
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-teal-200">
      <header className="flex items-center justify-between p-6 bg-white border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white shadow-sm">
            <Wallet size={20} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">WalletWise</h1>
        </div>
        <div className="text-sm text-slate-500 font-medium">
          Daily Budget: <span className="text-teal-600 font-bold">Rp 50.000</span>
        </div>
      </header>

      <div className="max-w-2xl mx-auto p-4 md:p-6 space-y-6">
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

        {activeTab === "chat" ? (
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 h-[60vh] flex flex-col overflow-hidden">
            <div className="flex-1 p-4 overflow-y-auto bg-slate-50/50">
              {transactions.length === 0 && !isLoading ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
                  <Wallet size={48} className="opacity-20 mb-2" strokeWidth={1.5} />
                  <p className="text-sm font-medium text-slate-500">Belum ada pengeluaran hari ini.</p>
                  <p className="text-xs text-slate-400">Ketik di bawah untuk mencatat otomatis.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {transactions.map((t, index) => (
                    <div key={index} className="p-4 bg-white border border-slate-100 shadow-sm rounded-xl flex justify-between items-center animate-in fade-in slide-in-from-bottom-2">
                      <div className="space-y-1">
                        <p className="font-bold text-slate-800 capitalize">{t.item_name}</p>
                        <span className="inline-block text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-1 rounded-md uppercase tracking-wider">
                          {t.category}
                        </span>
                      </div>
                      <p className="font-black text-red-500">
                        - Rp {Number(t.amount).toLocaleString("id-ID")}
                      </p>
                    </div>
                  ))}
                  
                  {isLoading && (
                    <div className="flex flex-col items-center justify-center py-6 text-teal-600 space-y-3">
                      <Loader2 className="animate-spin" size={28} />
                      <span className="text-xs font-medium animate-pulse text-slate-500">Menyimpan ke database...</span>
                    </div>
                  )}
                </div>
              )}
            </div>
            
            <div className="p-4 bg-white border-t border-slate-100">
              <div className="flex gap-3 relative">
                <input 
                  type="text" 
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={isLoading}
                  placeholder="Misal: Bensin motor 30rb..." 
                  className="flex-1 pl-4 pr-12 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all text-sm disabled:opacity-50"
                />
                <button 
                  onClick={handleSendMessage}
                  disabled={isLoading || !inputText.trim()}
                  className="absolute right-2 top-2 bottom-2 aspect-square bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 text-white rounded-lg transition-colors flex items-center justify-center"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 space-y-6 h-[60vh] overflow-y-auto">
            <div className="space-y-1">
              <h2 className="text-lg font-bold">Kalkulator Beli vs Tunda</h2>
              <p className="text-sm text-slate-500">Ubah harga barang impian menjadi beban waktu kerjamu.</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700">Nama Barang</label>
                <input type="text" placeholder="Misal: Sepatu baru..." className="w-full mt-1 px-4 py-3 bg-white rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 outline-none text-sm transition-all" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Harga (Rp)</label>
                <input type="number" placeholder="Misal: 1500000" className="w-full mt-1 px-4 py-3 bg-white rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 outline-none text-sm transition-all" />
              </div>
              <button className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl transition-colors shadow-sm">
                Hitung Jam Kerja
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}