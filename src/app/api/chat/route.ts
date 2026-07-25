import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Inisialisasi Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { text } = body;

    if (!text) {
      return NextResponse.json({ error: "Teks tidak boleh kosong" }, { status: 400 });
    }

    // Gunakan model flash yang paling cepat responnya
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // SYSTEM PROMPT: Memaksa LLM untuk hanya membalas dengan JSON yang ketat
    const prompt = `
      Kamu adalah API parser keuangan. Tugasmu HANYA mengekstrak data dari input user menjadi JSON.
      Dilarang memberikan sapaan, penjelasan, atau teks apapun selain JSON murni.
      
      Aturan Kategori: "Food", "Transport", "Entertainment", "Shopping", "Bills", "Others"
      Aturan Tipe: "expense" (pengeluaran) atau "income" (pemasukan)
      
      Format Wajib:
      {
        "amount": (integer, hanya angka, tanpa titik/koma/Rp),
        "category": (string kategori sesuai aturan),
        "type": (string tipe),
        "item_name": (string, nama barang singkat)
      }

      Input User: "${text}"
    `;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    
    // Membersihkan format markdown bawaan LLM (misal: ```json ... ```)
    const cleanedText = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
    
    // Parse ke JSON Object
    const data = JSON.parse(cleanedText);

    return NextResponse.json(data);
    
  } catch (error) {
    console.error("LLM Error:", error);
    return NextResponse.json(
      { error: "Gagal memproses transaksi. Coba lagi dengan kalimat yang lebih jelas." }, 
      { status: 500 }
    );
  }
}