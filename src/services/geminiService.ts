import { GoogleGenAI, Type, FunctionDeclaration } from "@google/genai";
import { Product, InventoryItem, Order } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const generateAIResponseStream = async function* (
  prompt: string, 
  context: { products: Product[], inventory: InventoryItem[], orders: Order[] }
) {
  // Pre-calculate common metrics to avoid tool overhead
  const lowStockItems = context.inventory.filter(item => item.stock < 10).map(i => i.name).join(", ");
  const totalRevenue = context.orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrders = context.orders.length;
  const recentOrders = context.orders.slice(0, 3).map(o => `Rp${o.total.toLocaleString()}`).join(", ");

  const systemInstruction = `
    Anda adalah SiFinance AI, asisten analis UMKM yang sangat cepat dan efisien.
    Data Utama: 
    - Stok Rendah: ${lowStockItems || 'Semua aman'}
    - Total Penjualan: Rp${totalRevenue.toLocaleString()} (${totalOrders} transaksi)
    - Transaksi Terakhir: ${recentOrders}

    ATURAN:
    1. Berikan jawaban yang SINGKAT, PADAT, dan LANGSUNG pada intinya.
    2. Gunakan Markdown sederhana (bold, list).
    3. Hasilkan maksimal 2-3 kalimat per poin.
  `;

  const responseStream = await ai.models.generateContentStream({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      systemInstruction,
      temperature: 0.1, // Lower temperature for faster, more deterministic answers
    }
  });

  for await (const chunk of responseStream) {
    if (chunk.text) {
      yield chunk.text;
    }
  }
};
