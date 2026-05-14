import React from 'react';
import { 
  Sparkles, 
  Send, 
  Bot, 
  User, 
  PieChart, 
  TrendingUp, 
  AlertCircle,
  Hash,
  RefreshCw,
  Lightbulb,
  ArrowRight,
  ShieldCheck,
  Zap,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';

interface Message {
  id: string;
  type: 'bot' | 'user';
  text: string;
  timestamp: string;
  suggestions?: string[];
  dataContext?: any;
}

import { useStore } from '../context/StoreContext';
import { generateAIResponseStream } from '../services/geminiService';

const AIPage = () => {
  const { products, inventory, orders } = useStore();
  const [messages, setMessages] = React.useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      text: 'Halo! Saya **SiFinance AI**. Asisten cerdas Anda untuk analisa bisnis.\n\nSaya sudah memproses data toko Anda. Apa yang ingin Anda ketahui hari ini?',
      timestamp: '09:00',
      suggestions: [
        'Analisa stok menipis',
        'Prediksi omzet bulan ini',
        'Saran promo bundling'
      ]
    }
  ]);
  const [insights, setInsights] = React.useState<{type: string, text: string}[]>([
    { type: 'info', text: 'Selesai sinkronisasi data 12 menit yang lalu' },
    { type: 'success', text: 'Performa penjualan naik 12% minggu ini' }
  ]);
  const [inputText, setInputText] = React.useState('');
  const [isTyping, setIsTyping] = React.useState(false);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  React.useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text: string = inputText) => {
    if (!text.trim() || isTyping) return;

    const newUserMsg: Message = {
      id: Date.now().toString(),
      type: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newUserMsg]);
    setInputText('');
    setIsTyping(true);

    try {
      const botMsgId = (Date.now() + 1).toString();
      const initialBotMsg: Message = {
        id: botMsgId,
        type: 'bot',
        text: '',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestions: ["Analisa tren penjualan", "Saran restock barang", "Laporan laba rugi"]
      };
      
      setMessages(prev => [...prev, initialBotMsg]);
      setIsTyping(false); // We can hide the static typing indicator since we are streaming text

      const responseStream = await generateAIResponseStream(text, { products, inventory, orders });
      let fullText = '';
      
      for await (const chunk of responseStream) {
        fullText += chunk;
        setMessages(prev => prev.map(m => m.id === botMsgId ? { ...m, text: fullText } : m));
      }
    } catch (error) {
      console.error("Gemini Error:", error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        text: 'Maaf, terjadi gangguan pada sistem AI. Silakan coba kembali.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-100px)] md:h-[calc(100vh-160px)] gap-8 selection:bg-brand-500 selection:text-white">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 shrink-0">
        <motion.div
           initial={{ opacity: 0, x: -10 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.3 }}
        >
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-brand rounded-2xl text-white shadow-2xl shadow-brand-500/20 scale-110">
               <Sparkles size={24} />
            </div>
            <div className="flex flex-col ml-1">
              <h1 className="text-3xl font-black text-slate-900 tracking-tighter leading-none">SiFinance AI <span className="text-brand-500">Assistant</span></h1>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-2">Intelligent SME Ecosystem</p>
            </div>
          </div>
        </motion.div>
        <div className="flex items-center gap-3 px-4 py-2 bg-emerald-50 rounded-2xl border border-emerald-100 shadow-sm shadow-emerald-500/5">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Core Status: Hyper-Fast</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-8 min-h-0 overflow-y-auto lg:overflow-visible">
        {/* Chat Section */}
        <div className="flex-1 flex flex-col min-h-[500px] lg:min-h-0 bg-white rounded-[3rem] border border-slate-100 shadow-2xl shadow-brand-500/5 overflow-hidden">
          <div className="flex-1 overflow-y-auto p-10 space-y-8 scrollbar-thin scrollbar-thumb-slate-200">
            {messages.map((msg) => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                key={msg.id}
                className={`flex gap-5 ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg ${
                  msg.type === 'bot' 
                    ? 'bg-gradient-brand text-white shadow-brand-500/20' 
                    : 'bg-slate-100 text-slate-400'
                }`}>
                  {msg.type === 'bot' ? <Bot size={24} /> : <User size={24} />}
                </div>
                <div className={`max-w-[75%] flex flex-col ${msg.type === 'user' ? 'items-end' : ''}`}>
                  <div className={`p-6 rounded-[2rem] text-sm leading-relaxed font-medium shadow-sm border prose prose-slate max-w-none ${
                    msg.type === 'bot' 
                      ? 'bg-slate-50 text-slate-700 rounded-tl-none border-slate-100' 
                      : 'bg-gradient-to-br from-brand-600 to-brand-700 text-white rounded-tr-none shadow-xl shadow-brand-500/10 border-transparent prose-invert'
                  }`}>
                    <Markdown>{msg.text}</Markdown>
                  </div>
                  <span className="text-[10px] font-black text-slate-300 mt-2 uppercase tracking-widest">{msg.timestamp}</span>
                  
                  {msg.suggestions && (
                    <div className="flex flex-wrap gap-3 mt-4">
                      {msg.suggestions.map((suggestion, i) => (
                        <button 
                          key={i}
                          onClick={() => handleSend(suggestion)}
                          className="px-5 py-2.5 bg-white border-2 border-slate-100 rounded-2xl text-[10px] font-black text-slate-600 hover:border-brand-500 hover:text-brand-600 transition-all shadow-sm active:scale-95 uppercase tracking-wider"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
            {isTyping && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-5"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-brand text-white flex items-center justify-center shadow-lg shadow-brand-500/20">
                  <Bot size={24} className="animate-pulse" />
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex gap-1 items-center">
                  <span className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '200ms' }} />
                  <span className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '400ms' }} />
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-8 bg-slate-50/50 border-t border-slate-100 backdrop-blur-md">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="relative flex items-center max-w-4xl mx-auto"
            >
              <input 
                type="text" 
                placeholder="Ask your assistant anything..." 
                className="w-full pl-8 pr-20 py-5 bg-white border-2 border-slate-100 rounded-[2.5rem] focus:border-brand-500 shadow-xl shadow-brand-500/5 transition-all text-sm font-semibold outline-none"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
              <button 
                type="submit"
                className="absolute right-2.5 p-4 bg-gradient-brand text-white rounded-[2rem] hover:shadow-2xl hover:shadow-brand-500/20 transition-all active:scale-90"
              >
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>

        {/* Info/Insight Side */}
        <div className="w-full lg:w-80 space-y-8 h-full">
          <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl shadow-brand-500/5">
            <h3 className="text-lg font-black text-slate-900 mb-8 flex items-center gap-3">
              <div className="p-2 bg-amber-50 rounded-xl text-amber-500">
                <Lightbulb size={20} />
              </div>
              Business Insights
            </h3>
            <div className="space-y-4">
               {insights.map((insight, idx) => (
                 <motion.div 
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   key={idx}
                   className={`p-5 rounded-2xl border flex gap-4 ${
                     insight.type === 'warning' ? 'bg-rose-50 border-rose-100' :
                     insight.type === 'success' ? 'bg-emerald-50 border-emerald-100' :
                     'bg-slate-50 border-slate-100'
                   }`}
                 >
                   <div className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
                     insight.type === 'warning' ? 'bg-rose-500 text-white' :
                     insight.type === 'success' ? 'bg-emerald-500 text-white' :
                     'bg-slate-400 text-white'
                   }`}>
                     {insight.type === 'warning' ? <AlertCircle size={16} /> : 
                      insight.type === 'success' ? <TrendingUp size={16} /> : 
                      <Info size={16} />}
                   </div>
                   <p className={`text-[11px] font-bold leading-relaxed ${
                     insight.type === 'warning' ? 'text-rose-700' :
                     insight.type === 'success' ? 'text-emerald-700' :
                     'text-slate-600'
                   }`}>
                     {insight.text}
                   </p>
                 </motion.div>
               ))}

               {insights.length === 0 && (
                 <div className="text-center py-10">
                   <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-300">
                      <Zap size={20} />
                   </div>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">No New Insights</p>
                 </div>
               )}
            </div>
          </div>

          <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl shadow-brand-500/5">
            <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-3">
              <div className="p-2 bg-brand-50 rounded-xl text-brand-500">
                <ShieldCheck size={20} />
              </div>
              System Performance
            </h3>
            <div className="space-y-4">
               <div className="p-6 rounded-[2rem] bg-gradient-to-br from-brand-50 to-white border border-brand-100 shadow-sm group hover:shadow-md transition-shadow">
                 <div className="flex items-center justify-between mb-4">
                    <p className="text-[10px] font-black text-brand-700 uppercase tracking-[0.2em]">Confidence Score</p>
                    <div className="w-2 h-2 rounded-full bg-brand-500 animate-ping" />
                 </div>
                 <div className="flex items-end justify-between">
                    <p className="text-4xl font-black text-brand-900 tracking-tighter leading-none">98.4<span className="text-lg">%</span></p>
                    <span className="text-[10px] font-black text-brand-600 bg-brand-100 px-2 py-1 rounded-lg">High</span>
                 </div>
               </div>

               <div className="p-6 rounded-[2rem] bg-slate-50 border border-slate-100/50">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Sync Status</p>
                  <div className="flex items-center gap-3 text-slate-900">
                    <div className="p-2 bg-white rounded-xl shadow-sm">
                      <RefreshCw size={14} className="text-brand-600 animate-spin-slow" />
                    </div>
                    <span className="text-xs font-black tracking-tight uppercase">Live Sync: 08:30</span>
                  </div>
               </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group h-[280px]">
             <div className="absolute -right-8 -top-8 w-40 h-40 bg-brand-500/20 rounded-full blur-[80px] group-hover:scale-150 transition-transform duration-700" />
             <div className="relative z-10 flex flex-col h-full">
               <h4 className="font-black text-xl mb-3 tracking-tighter flex items-center gap-2">
                 <div className="p-1.5 bg-white/10 rounded-lg backdrop-blur-md">
                   <TrendingUp size={18} className="text-brand-400" />
                 </div>
                 Intelligence
               </h4>
               <p className="text-xs text-slate-300 font-medium leading-relaxed mb-6">
                 Sistem kami mendeteksi lonjakan pembelian cemilan di sore hari. Siapkan stok ekstra!
               </p>
               <button className="mt-auto w-full py-3.5 bg-white text-slate-900 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 hover:scale-[1.02] shadow-xl">
                 Action Plan
                 <ArrowRight size={14} />
               </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIPage;
