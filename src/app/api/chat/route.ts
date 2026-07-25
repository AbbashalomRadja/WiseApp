import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    if (!text) {
      return NextResponse.json({ error: "Teks tidak boleh kosong" }, { status: 400 });
    }

    // Melompat ke model generasi terbaru yang didukung secara universal oleh API Key baru
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
      Kamu adalah sistem parsing. Berikan balasan HANYA dalam format JSON murni, tanpa teks lain.
      Kategori: "Food", "Transport", "Entertainment", "Shopping", "Bills", "Others".
      Tipe: "expense" atau "income".
      
      Format Wajib:
      {
        "amount": 10000,
        "category": "Food",
        "type": "expense",
        "item_name": "nama barang"
      }

      Input User: "${text}"
    `;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    
    // Pembersihan manual dan super aman
    const cleanedText = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
    const data = JSON.parse(cleanedText);

    return NextResponse.json(data);
    
  } catch (error: any) {
    console.error("🔥 Error Detail:", error.message);
    return NextResponse.json({ error: "Sistem gagal memproses." }, { status: 500 });
  }
}