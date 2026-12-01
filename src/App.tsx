/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { 
  GraduationCap, 
  Rocket, 
  Wand2, 
  Landmark, 
  Laptop, 
  Brain, 
  BookOpen, 
  Trophy,
  ChevronRight,
  Menu,
  X,
  Moon,
  Sun,
  Search,
  ArrowRight,
  Calendar,
  User,
  Share2,
  Clock,
  Layout,
  ExternalLink,
  Sparkles,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Github,
  Linkedin,
  MessageSquare,
  MessageCircle,
  Hash,
  Copy,
  Check,
  Send,
  Trash2,
  ChevronLeft,
  Star,
  Lock,
  ArrowUp,
  Filter,
  CheckCircle2,
  FileText
} from 'lucide-react';
import { fetchLatestAIPosts, AIBlogPost } from './services/geminiService';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import DashboardAdmin, { Post } from './components/DashboardAdmin';
import InteractiveToolsModal from './components/InteractiveToolsModal';
import { initialPostsData } from './data/postsData';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Components
const Nav = ({ onNavigate, currentView, searchQuery, onSearchChange }: { 
  onNavigate: (view: 'home' | 'about' | 'admin') => void, 
  currentView: 'home' | 'about' | 'admin',
  searchQuery: string,
  onSearchChange: (query: string) => void
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Beranda', id: 'home' },
    { name: 'Materi', id: 'blog-posts' },
    { name: 'SKD CPNS', id: 'skd-section' },
    { name: 'Berita AI', id: 'ai-blog' },
    { name: 'Tentang', id: 'about' },
    { name: 'Admin', id: 'admin' },
  ];

  const handleNavClick = (id: string) => {
    if (id === 'about' || id === 'home' || id === 'admin') {
      onNavigate(id as any);
    } else {
      onNavigate('home');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6",
      isScrolled ? "bg-white/80 backdrop-blur-xl border-b border-slate-200 py-3" : "bg-transparent py-6"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.div 
          onClick={() => handleNavClick('home')}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <div className="w-10 h-10 bg-linear-to-br from-cyan-600 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-cyan-500/20 group-hover:rotate-12 transition-transform">
            <GraduationCap size={24} />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-black tracking-tighter text-slate-900 leading-none uppercase">CATATAN GURU IPS</h1>
            <p className="text-[10px] text-cyan-600 font-bold tracking-[0.2em] uppercase opacity-80">Futuristic Education</p>
          </div>
        </motion.div>

        <div className="hidden lg:flex items-center gap-2">
          {navItems.map((item, idx) => (
            <motion.button 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              key={item.id} 
              onClick={() => handleNavClick(item.id)}
              className={cn(
                "px-4 py-2 text-sm font-bold transition-all relative group",
                currentView === item.id || (currentView === 'home' && item.id === 'home') ? "text-slate-900" : "text-slate-600 hover:text-slate-900"
              )}
            >
              {item.name}
              {currentView === item.id && (
                <motion.span layoutId="nav-pill" className="absolute bottom-0 left-4 right-4 h-0.5 bg-cyan-600" />
              )}
            </motion.button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center bg-slate-100 border border-slate-200 rounded-xl px-3 py-1.5 focus-within:border-cyan-400/50 transition-colors">
            <Search size={16} className="text-slate-500" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari materi..." 
              className="bg-transparent border-none outline-none text-xs px-2 w-32 focus:w-48 transition-all text-slate-900" 
            />
          </div>
          <button className="w-10 h-10 flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors">
            <Sun size={20} />
          </button>
          <button 
            className="lg:hidden w-10 h-10 flex items-center justify-center text-slate-600 hover:text-slate-900 bg-slate-100 rounded-xl"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 0 }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-2xl border-b border-slate-200 p-6 lg:hidden overflow-hidden shadow-2xl"
            style={{ height: 'auto' }}
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 mb-2">
                <Search size={18} className="text-slate-500" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Cari materi..." 
                  className="bg-transparent border-none outline-none text-sm px-3 w-full text-slate-900" 
                />
              </div>
              {navItems.map((item) => (
                <button 
                  key={item.id} 
                  onClick={() => handleNavClick(item.id)} 
                  className="text-left text-xl font-bold text-slate-700 hover:text-cyan-600 transition-colors py-2 border-b border-slate-100"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-48 pb-32 overflow-hidden">
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-cyan-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-cyan-700 text-xs font-black uppercase tracking-widest mb-8">
            <Sparkles size={14} className="animate-pulse" />
            Empowering Modern Teachers
          </div>
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-display font-black text-slate-900 leading-[0.95] mb-8 tracking-tighter">
            Digital <span className="bg-linear-to-r from-cyan-600 via-indigo-600 to-rose-600 bg-clip-text text-transparent">Resources</span> for Social Science.
          </h1>
          <p className="text-xl text-slate-600 max-w-lg mb-10 leading-relaxed font-medium">
            Platform futuristik untuk guru IPS: menyederhanakan administrasi dengan AI dan memaksimalkan potensi siswa Generasi Z.
          </p>
          <div className="flex flex-wrap gap-5">
            <button 
              onClick={() => {
                const el = document.getElementById('blog-posts');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group px-8 py-4 bg-linear-to-r from-cyan-600 to-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-cyan-600/20 hover:scale-[1.05] active:scale-95 transition-all flex items-center gap-3"
            >
              Jelajahi Tools <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => {
                 const el = document.getElementById('ai-blog');
                 if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-white text-slate-900 font-black rounded-2xl border border-slate-200 hover:border-slate-300 transition-all shadow-sm"
            >
              Materi Gratis
            </button>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1, ease: "easeOut" }}
           className="relative"
        >
          <div className="relative z-10 p-6 bg-white border border-slate-200 rounded-[48px] rotate-2 hover:rotate-0 transition-transform duration-700 shadow-2xl">
            <div className="aspect-square bg-slate-50 rounded-[36px] overflow-hidden relative group border border-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&auto=format&fit=crop&q=80" 
                alt="Teacher with AI" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-linear-to-t from-white/80 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="p-6 rounded-3xl bg-white/90 backdrop-blur-md border border-slate-200 shadow-xl">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="p-2 rounded-xl bg-cyan-600/10 text-cyan-600"><Sparkles size={16}/></span>
                    <h4 className="font-black text-slate-900 text-sm uppercase tracking-wider">AI Teaching Assistant</h4>
                  </div>
                  <p className="text-xs text-slate-600">Generate RPP dan Bank Soal dalam sekejap.</p>
                </div>
              </div>
            </div>
          </div>
          
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 z-20 p-5 rounded-2xl bg-white border border-slate-200 shadow-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-linear-to-br from-cyan-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-lg">A+</div>
              <div>
                <p className="text-[10px] text-slate-400 font-black uppercase">Trending Materi</p>
                <p className="text-xs text-slate-900 font-bold">Modul Ajar Fase D</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const ToolCard = ({ icon: Icon, title, desc, featured = false, index, onClick }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, duration: 0.4 }}
    whileHover={{ y: -8, scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className={cn(
      "group p-10 rounded-[40px] border transition-all duration-300 cursor-pointer relative overflow-hidden flex flex-col justify-between",
      featured 
        ? "bg-linear-to-br from-cyan-600 to-indigo-600 border-none shadow-2xl shadow-cyan-600/20 text-white" 
        : "bg-white border-slate-200 hover:border-cyan-600 hover:shadow-xl shadow-sm"
    )}
  >
    <div>
      <div className={cn(
        "w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-all duration-500 shadow-md",
        featured ? "bg-white/20 text-white" : "bg-cyan-600/5 text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white group-hover:rotate-6"
      )}>
        <Icon size={32} />
      </div>
      <h3 className={cn("text-2xl font-black mb-4 tracking-tight transition-colors", featured ? "text-white" : "text-slate-900 group-hover:text-cyan-600")}>
        {title}
      </h3>
      <p className={cn("text-sm leading-relaxed mb-8 font-medium", featured ? "text-white/80" : "text-slate-600")}>
        {desc}
      </p>
    </div>
    <div className={cn("flex items-center gap-2 text-sm font-black uppercase tracking-wider pt-4", featured ? "text-white" : "text-cyan-600")}>
      Buka Alat <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
    </div>
  </motion.div>
);

const SKDSection = ({ onOpenCbt }: { onOpenCbt?: () => void }) => {
  const categories = [
    { type: 'twk', title: 'TWK', full: 'Tes Wawasan Kebangsaan', desc: 'Pemahaman nilai kebangsaan, Pancasila, UUD 1945, Bhinneka Tunggal Ika, dan integritas.', stats: ['30 Soal', '20 Menit'], color: 'from-cyan-600 to-cyan-700', icon: Trophy },
    { type: 'tiu', title: 'TIU', full: 'Tes Intelegensi Umum', desc: 'Penalaran logis, analitik, silogisme, numerik berhitung cepat, dan figural.', stats: ['35 Soal', '30 Menit'], color: 'from-indigo-600 to-indigo-700', icon: Brain },
    { type: 'tkp', title: 'TKP', full: 'Tes Karakteristik Pribadi', desc: 'Pelayanan publik, jejaring kerja, sosial budaya, TIK, profesionalisme, dan anti radikalisme.', stats: ['45 Soal', '35 Menit'], color: 'from-rose-600 to-rose-700', icon: User },
  ];

  return (
    <section id="skd-section" className="py-32 bg-white relative overflow-hidden border-y border-slate-100 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <span className="px-5 py-2 rounded-full bg-cyan-600/5 border border-cyan-600/10 text-cyan-700 text-[10px] font-black uppercase tracking-[0.4em] mb-6 inline-block">Career Accelerator</span>
          <h2 className="text-5xl lg:text-7xl font-display font-black text-slate-900 mb-6 tracking-tighter leading-none">Mastering <span className="bg-linear-to-r from-cyan-600 to-indigo-600 bg-clip-text text-transparent">SKD CAT.</span></h2>
          <p className="text-slate-600 max-w-3xl mx-auto text-lg font-medium">Persiapan intensif taklukkan Seleksi Kompetensi Dasar CPNS dengan sistem simulasi interaktif CAT BKN.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10 mb-16">
          {categories.map((cat, idx) => (
            <motion.div 
              key={cat.type}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ delay: idx * 0.1, duration: 0.3 }}
              className="p-10 rounded-[48px] bg-slate-50 border border-slate-100 hover:border-cyan-600/30 hover:shadow-xl transition-all duration-300 group shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className={cn("w-20 h-20 rounded-3xl bg-linear-to-br flex items-center justify-center text-white mb-8 shadow-xl group-hover:rotate-6 transition-transform duration-300", cat.color)}>
                  <cat.icon size={36} />
                </div>
                <h3 className="text-3xl font-black text-slate-900 mb-2">{cat.title}</h3>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">{cat.full}</p>
                <p className="text-slate-600 text-sm mb-10 leading-relaxed font-medium">{cat.desc}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200/60">
                {cat.stats.map(s => (
                  <div key={s} className="p-4 rounded-2xl bg-white text-center border border-slate-200 shadow-xs">
                    <div className="text-sm font-black text-slate-900">{s}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenCbt}
            className="px-10 py-5 bg-linear-to-r from-cyan-600 via-indigo-600 to-rose-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-indigo-600/20 hover:shadow-2xl transition-all duration-300 inline-flex items-center gap-3 cursor-pointer"
          >
            <Laptop size={20} /> Coba Simulasi CAT CPNS Interaktif <ArrowRight size={20} />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

const AIBlogSection = () => {
  const [posts, setPosts] = useState<AIBlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await fetchLatestAIPosts();
        setPosts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadPosts();
  }, []);

  if (loading) {
    return (
      <div id="ai-blog" className="py-20 text-center scroll-mt-20">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-cyan-600 mb-4"></div>
        <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Memuat Rekomendasi AI...</p>
      </div>
    );
  }

  return (
    <section id="ai-blog" className="py-24 bg-white rounded-[60px] mx-6 -mt-10 mb-32 relative overflow-hidden shadow-2xl shadow-slate-200/60 border border-slate-100 scroll-mt-20">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-600/5 rounded-full blur-[120px] -mr-64 -mt-64" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] -ml-64 -mb-64" />

      <div className="max-w-7xl mx-auto px-10 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-cyan-100 text-cyan-600 border border-cyan-200">
                <Sparkles size={20} />
              </div>
              <span className="text-[10px] font-black tracking-[0.4em] text-cyan-600 uppercase">AI CURATED FEED</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter leading-tight">
              Berita &amp; <span className="bg-linear-to-r from-cyan-600 to-indigo-600 bg-clip-text text-transparent">Referensi AI.</span>
            </h2>
            <p className="text-slate-500 mt-4 max-w-xl font-medium">
              Informasi terkini dari jagat digital yang diproses secara cerdas untuk wawasan Anda hari ini.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> Streaming Aktif
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group p-8 bg-white rounded-[40px] border border-slate-100 hover:border-cyan-500/30 hover:shadow-xl transition-all flex flex-col h-full shadow-sm"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="px-3 py-1 bg-cyan-50 text-cyan-600 text-[9px] font-black uppercase tracking-widest rounded-lg border border-cyan-100">
                  {post.category}
                </span>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{post.date}</span>
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-4 line-clamp-2 leading-tight group-hover:text-cyan-600 transition-colors">
                {post.title}
              </h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8 line-clamp-3 opacity-80 group-hover:opacity-100 transition-opacity">
                {post.snippet}
              </p>
              <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 shadow-inner border border-slate-100">
                    <User size={14} />
                  </div>
                  <span className="text-[10px] font-black text-slate-500 uppercase">{post.author}</span>
                </div>
                <a href={post.url} target="_blank" rel="no-referrer" className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-cyan-600 hover:text-white transition-all shadow-sm">
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AuthorBio = () => {
  const authorInfo = {
    name: "Catur Pamungkas",
    role: "Social Science Educator | EdTech Enthusiast",
    bio: "Hanya seorang guru yang senang belajar. Mengabdi di Kebumen sejak 2017, mencoba terus konsisten berbagi lewat konsep 'Educate, Empowering, Social and Nature' demi pendidikan yang lebih manusiawi.",
    avatar: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg_xGA0vAhTybTMbkeCIRPHa3sf6ZinpuauCEY9ebkdN5cwa8YPm_tViBEbDa_Tmk-lKqPwh33qr3fXKexhVsJ4lxervAZkUxlNBXVay66rmxxB7cpgRU7Z7wMJ0ccZD8lTSrduMJRLsdLriNo3qbpKVHBAG5vRxLsXC5nYwsWJx2sJRI_VwSei_ns_xeVI/s16000/Gemini_Generated_Image_2m7j2t2m7j2t2m7j.png",
    socials: [
      { name: 'Facebook', icon: Facebook, link: 'https://facebook.com/pamungkas.toer', color: 'hover:text-[#1877F2] hover:bg-blue-50' },
      { name: 'Twitter', icon: Twitter, link: 'https://x.com/@kangtoer', color: 'hover:text-[#1DA1F2] hover:bg-sky-50' },
      { name: 'Instagram', icon: Instagram, link: 'https://instagram.com/kangtoer', color: 'hover:text-[#E4405F] hover:bg-pink-50' },
      { name: 'YouTube', icon: Youtube, link: 'https://www.youtube.com/@KangToer', color: 'hover:text-[#FF0000] hover:bg-red-50' },
      { name: 'Threads', icon: Hash, link: 'https://threads.net/@kangtoer', color: 'hover:text-black hover:bg-slate-100' },
      { name: 'WhatsApp', icon: MessageCircle, link: 'https://whatsapp.com/channel/0029Vb6R2Ny2v1J1dll5Mq27', color: 'hover:text-[#25D366] hover:bg-green-50' }
    ]
  };

  return (
    <div className="mt-20 p-8 md:p-12 bg-white rounded-[40px] border border-slate-100 shadow-2xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-600/5 rounded-bl-[100px] -mr-10 -mt-10 transition-transform group-hover:scale-110" />
      
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-10 relative z-10">
        <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden shadow-sm border border-slate-100 transition-all duration-500 group-hover:shadow-md">
          <img src={authorInfo.avatar} alt={authorInfo.name} className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <div className="mb-4">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-cyan-600 mb-2 block">Penulis Artikel</span>
            <h3 className="text-3xl font-black text-slate-900 tracking-tighter mb-1">{authorInfo.name}</h3>
            <p className="text-sm font-bold text-slate-400 italic">{authorInfo.role}</p>
          </div>
          
          <p className="text-slate-600 font-medium leading-relaxed mb-6 max-w-2xl">
            {authorInfo.bio}
          </p>
          
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            {authorInfo.socials.map((social, idx) => (
              <a 
                key={idx} 
                href={social.link}
                target="_blank"
                rel="no-referrer"
                className={cn(
                  "w-10 h-10 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center transition-all shadow-sm",
                  social.color
                )}
                title={social.name}
              >
                <social.icon size={18} strokeWidth={2.5} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const PostCard = ({ index, title, category, date, author, image, readTime, tags, onClick }: any) => {
  const [showShare, setShowShare] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOptions = [
    { name: 'Facebook', icon: Facebook, color: 'text-[#1877F2]' },
    { name: 'Twitter', icon: Twitter, color: 'text-[#1DA1F2]' },
    { name: 'LinkedIn', icon: Linkedin, color: 'text-[#0A66C2]' }
  ];

  return (
    <motion.article 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group cursor-pointer flex flex-col h-full relative"
      onClick={onClick}
    >
      <div className="aspect-[16/10] bg-slate-200 rounded-[24px] md:rounded-[40px] overflow-hidden mb-8 relative border border-slate-100 shadow-xl group/img">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
        />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4 md:top-6 md:left-6 px-4 py-2 glass-morphism rounded-2xl text-slate-900 text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2.5 z-10 shadow-2xl border border-white/20">
          <div className="p-1 rounded-lg bg-cyan-600 text-white shadow-lg shadow-cyan-600/30">
            <Layout size={10} strokeWidth={3} />
          </div>
          {category}
        </div>

        {/* Share Button Trigger */}
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 z-20">
          <div className="relative">
            <motion.button
              onClick={(e) => {
                e.stopPropagation();
                setShowShare(!showShare);
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-slate-900 px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-2xl flex items-center gap-3 border border-white/50"
            >
              <Share2 size={16} className="text-cyan-600" />
              Bagikan Postingan
            </motion.button>

            <AnimatePresence>
              {showShare && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-48 bg-white rounded-3xl shadow-2xl border border-slate-100 p-2 z-30"
                >
                  <div className="flex flex-col gap-1">
                    {shareOptions.map((option) => (
                      <button
                        key={option.name}
                        onClick={(e) => {
                          e.stopPropagation();
                          // Handle share logic here
                          setShowShare(false);
                        }}
                        className="flex items-center gap-3 w-full px-4 py-3 hover:bg-slate-50 rounded-2xl transition-colors text-left"
                      >
                        <option.icon size={18} className={option.color} />
                        <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">{option.name}</span>
                      </button>
                    ))}
                    <div className="h-[1px] bg-slate-100 my-1 mx-2" />
                    <button
                      onClick={handleCopy}
                      className="flex items-center gap-3 w-full px-4 py-3 hover:bg-slate-50 rounded-2xl transition-colors text-left"
                    >
                      {copied ? (
                        <>
                          <Check size={18} className="text-green-500" />
                          <span className="text-[10px] font-bold text-green-600 uppercase tracking-wider">Tersalin!</span>
                        </>
                      ) : (
                        <>
                          <Copy size={18} className="text-slate-400" />
                          <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">Salin Link</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      
      <div className="flex-grow px-2" onClick={() => setShowShare(false)}>
      <h3 className="text-2xl font-black text-slate-900 leading-tight mb-4 group-hover:text-cyan-600 transition-colors line-clamp-2 selection:bg-cyan-100">
        {title}
      </h3>
      
      {/* Tags Section */}
      <div className="flex flex-wrap gap-2 mb-8">
        {tags?.slice(0, 3).map((tag: string) => (
          <span 
            key={tag} 
            className="px-2.5 py-1 bg-slate-100 text-slate-500 text-[8px] font-black uppercase tracking-wider rounded-lg hover:bg-slate-200 transition-colors"
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
    
    <div className="flex flex-wrap items-center gap-y-4 gap-x-8 text-[9px] font-black text-slate-400 uppercase tracking-[0.15em] border-t border-slate-100 pt-8 mt-auto px-2">
      <div className="flex items-center gap-3 group-hover:text-cyan-600 transition-colors">
        <Calendar size={14} className="text-slate-300 group-hover:text-cyan-600 transition-colors" strokeWidth={2.5} />
        {date}
      </div>
      
      <div className="flex items-center gap-3 group-hover:text-cyan-600 transition-colors">
        <User size={14} className="text-slate-300 group-hover:text-cyan-600 transition-colors" strokeWidth={2.5} />
        <div className="flex items-center gap-3">
          <span className="text-slate-500">{author}</span>
          <div className="flex items-center gap-2 ml-1 bg-slate-100/50 p-1.5 rounded-lg border border-slate-200/50">
            <a href="#" onClick={(e) => e.stopPropagation()} className="hover:text-[#1877F2] transition-colors" title="Facebook">
              <Facebook size={10} fill="currentColor" fillOpacity={0.2} />
            </a>
            <a href="#" onClick={(e) => e.stopPropagation()} className="hover:text-[#1DA1F2] transition-colors" title="Twitter">
              <Twitter size={10} fill="currentColor" fillOpacity={0.2} />
            </a>
            <a href="#" onClick={(e) => e.stopPropagation()} className="hover:text-[#0A66C2] transition-colors" title="LinkedIn">
              <Linkedin size={10} fill="currentColor" fillOpacity={0.2} />
            </a>
            <a href="#" onClick={(e) => e.stopPropagation()} className="hover:text-[#181717] transition-colors" title="GitHub">
              <Github size={10} />
            </a>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-full border border-slate-100 text-slate-500 font-bold group-hover:border-cyan-200 group-hover:bg-cyan-50/30 transition-all">
          <Clock size={12} className="text-cyan-600" strokeWidth={3} />
          {readTime}
        </div>
      </div>
    </div>
    </motion.article>
  );
};

const CommentSection = ({ postId }: { postId: string }) => {
  const [comments, setComments] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [text, setText] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem(`comments-${postId}`);
    if (saved) setComments(JSON.parse(saved));
  }, [postId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    const newComment = {
      id: Date.now(),
      name,
      text,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      isAdmin: name.toLowerCase().includes('admin') // Simple mock for admin status
    };

    const updated = [newComment, ...comments];
    setComments(updated);
    localStorage.setItem(`comments-${postId}`, JSON.stringify(updated));
    setName('');
    setText('');
  };

  const deleteComment = (id: number) => {
    const updated = comments.filter(c => c.id !== id);
    setComments(updated);
    localStorage.setItem(`comments-${postId}`, JSON.stringify(updated));
  };

  return (
    <div className="mt-20 pt-12 border-t border-slate-200">
      <div className="flex items-center gap-3 mb-10">
        <div className="p-3 rounded-2xl bg-cyan-600/5 text-cyan-600">
          <MessageSquare size={24} />
        </div>
        <h3 className="text-3xl font-black text-slate-900 tracking-tighter">
          Diskusi & Feedback <span className="text-slate-400 font-bold text-lg">({comments.length})</span>
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="mb-16 p-8 bg-white rounded-[32px] border border-slate-100 shadow-xl">
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Nama Lengkap</label>
            <input 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Masukkan nama..." 
              className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-cyan-600 outline-none transition-all font-bold text-slate-900" 
            />
          </div>
          <div className="space-y-2 flex flex-col justify-end">
            <button className="px-8 py-4 bg-linear-to-r from-cyan-600 to-indigo-600 text-white font-black rounded-2xl shadow-lg shadow-cyan-600/20 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all">
              Kirim Komentar <Send size={18} />
            </button>
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Pesan / Masukan</label>
          <textarea 
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Bagikan pemikiran Anda..." 
            className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-cyan-600 outline-none transition-all font-bold text-slate-900 resize-none" 
          />
        </div>
      </form>

      <div className="space-y-8">
        <AnimatePresence>
          {comments.map((comment) => (
            <motion.div 
              key={comment.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="p-8 bg-white border border-slate-100 rounded-[32px] shadow-sm relative group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center text-white font-black shadow-lg",
                    comment.isAdmin ? "bg-linear-to-br from-indigo-600 to-rose-600" : "bg-linear-to-br from-cyan-600 to-indigo-600"
                  )}>
                    {comment.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 flex items-center gap-2">
                      {comment.name}
                      {comment.isAdmin && <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 text-[8px] uppercase tracking-tighter rounded-md font-black italic">Moderator</span>}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">{comment.date}</span>
                  </div>
                </div>
                <button 
                  onClick={() => deleteComment(comment.id)}
                  className="opacity-0 group-hover:opacity-100 p-2 text-slate-300 hover:text-rose-600 transition-all rounded-xl hover:bg-rose-50"
                >
                  <Trash2 size={18} />
                </button>
              </div>
              <p className="text-slate-600 leading-relaxed font-medium pl-16">
                {comment.text}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {comments.length === 0 && (
          <div className="text-center py-20 bg-slate-100/50 rounded-[40px] border-2 border-dashed border-slate-200">
            <p className="text-slate-400 font-bold">Belum ada diskusi. Jadilah yang pertama memberikan masukan!</p>
          </div>
        )}
      </div>
    </div>
  );
};

const AboutSection = () => {
  const socialLinks = [
    { name: 'Facebook', icon: Facebook, link: 'https://facebook.com/pamungkas.toer', color: 'hover:text-blue-600' },
    { name: 'Twitter', icon: Twitter, link: 'https://x.com/@kangtoer', color: 'hover:text-sky-500' },
    { name: 'Instagram', icon: Instagram, link: 'https://instagram.com/kangtoer', color: 'hover:text-pink-600' },
    { name: 'YouTube', icon: Youtube, link: 'https://www.youtube.com/@KangToer', color: 'hover:text-red-600' },
    { name: 'Threads', icon: Hash, link: 'https://threads.net/@kangtoer', color: 'hover:text-slate-900' },
    { name: 'WhatsApp', icon: MessageCircle, link: 'https://whatsapp.com/channel/0029Vb6R2Ny2v1J1dll5Mq27', color: 'hover:text-green-600' }
  ];

  return (
    <div className="pt-40 pb-32 max-w-5xl mx-auto px-6">
      <div className="grid lg:grid-cols-12 gap-16 items-start">
        <div className="lg:col-span-5 sticky top-40">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-[60px] overflow-hidden border-8 border-white shadow-2xl skew-y-3 hover:skew-y-0 transition-transform duration-700">
              <img 
                src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg_xGA0vAhTybTMbkeCIRPHa3sf6ZinpuauCEY9ebkdN5cwa8YPm_tViBEbDa_Tmk-lKqPwh33qr3fXKexhVsJ4lxervAZkUxlNBXVay66rmxxB7cpgRU7Z7wMJ0ccZD8lTSrduMJRLsdLriNo3qbpKVHBAG5vRxLsXC5nYwsWJx2sJRI_VwSei_ns_xeVI/s16000/Gemini_Generated_Image_2m7j2t2m7j2t2m7j.png" 
                alt="Catur Pamungkas" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-linear-to-br from-cyan-600 to-indigo-600 p-8 rounded-[40px] text-white shadow-2xl max-w-[240px]">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-80 mb-2">Motto Hidup</p>
              <h4 className="text-xl font-display font-black leading-tight italic">"Educate, Empowering, Social and Nature."</h4>
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-cyan-600 mb-6 block">Personal Branding</span>
            <h1 className="text-5xl md:text-7xl font-display font-black text-slate-900 tracking-tighter mb-8 leading-[0.9]">
              Catur <span className="bg-linear-to-r from-cyan-600 via-indigo-600 to-rose-600 bg-clip-text text-transparent">Pamungkas.</span>
            </h1>
            
            <div className="flex flex-wrap gap-3 mb-12">
              {["Social Science Educator", "EdTech Enthusiast", "Tentor Freelance", "CPNS Mentor"].map(tag => (
                <span key={tag} className="px-4 py-2 bg-slate-100 border border-slate-200 rounded-2xl text-[10px] font-black text-slate-600 uppercase tracking-widest">{tag}</span>
              ))}
            </div>

            <div className="space-y-8 text-slate-600 font-medium leading-relaxed mb-16 text-lg">
              <p>
                Halo, saya <strong>Catur Pamungkas</strong>. Saya adalah seorang guru yang kebetulan punya minat besar di bidang teknologi pembelajaran, khususnya Ilmu Pengetahuan Sosial (IPS). Sampai hari ini, saya masih terus belajar bagaimana menjadi pendidik yang baik bagi anak-anak.
              </p>
              <p>
                Saya memulai langkah sebagai guru pada tahun <strong>2017</strong>. Dari pengalaman selama ini, saya belajar bahwa secanggih apa pun teknologi yang kita pakai di kelas, hal yang paling penting tetaplah hubungan baik dan perhatian tulus kita kepada setiap siswa.
              </p>
              <p>
                Saat ini, saya juga sehari-hari aktif di <strong>MGMP IPS SMP Kabupaten Kebumen</strong>. Di sana, saya senang bisa duduk bareng dan berbagi pengalaman dengan teman-teman guru lainnya. Bukan karena saya merasa paling tahu, tapi karena saya percaya bahwa dengan saling berbagi, kita bisa tumbuh bersama.
              </p>
              <p>
                Konsep <em>"Educate, Empowering, Social and Nature"</em> bagi saya adalah pengingat sederhana. Mendidik itu bukan cuma soal nilai, tapi soal memberdayakan potensi siswa, menjaga kepedulian sosial, dan tidak lupa mencintai alam sekitar kita.
              </p>
            </div>

            <div className="p-10 bg-slate-50 rounded-[48px] border border-slate-100 shadow-sm mb-16">
              <h4 className="text-xl font-black text-slate-900 mb-6 tracking-tight">Terhubung dengan Saya</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                {socialLinks.map((social) => (
                  <a 
                    key={social.name} 
                    href={social.link}
                    target="_blank"
                    rel="no-referrer"
                    className={cn(
                      "flex items-center gap-3 text-sm font-bold text-slate-500 transition-colors group",
                      social.color
                    )}
                  >
                    <div className="p-3 bg-white rounded-2xl shadow-sm border border-slate-200 group-hover:border-current transition-colors">
                      <social.icon size={20} />
                    </div>
                    {social.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex flex-col">
                <span className="text-3xl font-black text-slate-900 leading-none">2017</span>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Mengabdi Sejak</span>
              </div>
              <div className="w-[1px] h-12 bg-slate-200" />
              <div className="flex flex-col">
                <span className="text-3xl font-black text-slate-900 leading-none">Kab. Kebumen</span>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Home Base</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
const AdminLock = ({ onUnlock, onCancel }: { onUnlock: () => void, onCancel: () => void }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'catur123') {
       onUnlock();
    } else {
       setError(true);
    }
  };

  return (
    <div className="pt-32 pb-32 max-w-sm mx-auto px-6 min-h-[80vh] flex flex-col justify-center">
      <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200 relative overflow-hidden">
         <div className="absolute top-0 right-0 p-4 opacity-5">
            <Lock size={120} />
         </div>
         <div className="relative z-10">
           <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-full flex items-center justify-center">
                 <Lock className="text-slate-400" size={24} />
              </div>
           </div>
           <h2 className="text-2xl font-black text-center text-slate-900 mb-2">Admin Access</h2>
           <p className="text-slate-500 text-center mb-8 text-sm font-medium">Please enter your master password to continue to the dashboard.</p>
           <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                   type="password"
                   value={password}
                   onChange={(e) => { setPassword(e.target.value); setError(false); }}
                   placeholder="Enter password..."
                   className={cn("w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none font-bold text-slate-900 shadow-inner", error ? "border-rose-500 focus:border-rose-600" : "border-slate-200 focus:border-cyan-600")}
                />
                {error && <p className="text-rose-500 text-xs mt-2 font-bold animate-pulse">Incorrect password.</p>}
              </div>
              <div className="flex gap-3 mt-8">
                 <button type="button" onClick={onCancel} className="flex-1 py-3 text-slate-500 font-bold hover:bg-slate-50 hover:text-slate-700 rounded-xl transition-colors text-sm">Cancel</button>
                 <button type="submit" className="flex-1 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20 text-sm">Unlock</button>
              </div>
           </form>
         </div>
      </div>
    </div>
  );
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const [selectedPost, setSelectedPost] = useState<any>(null);
  const [currentView, setCurrentView] = useState<'home' | 'about' | 'admin'>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [selectedTool, setSelectedTool] = useState<'rpp' | 'banksoal' | 'cbt' | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view: 'home' | 'about' | 'admin') => {
    setSelectedPost(null);
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [allPosts, setAllPosts] = useState<Post[]>(initialPostsData);

  useEffect(() => {
    const savedPosts = localStorage.getItem('dashboardAdminPosts');
    if (savedPosts) {
      try {
        const parsed = JSON.parse(savedPosts);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setAllPosts(parsed);
        }
      } catch (e) {
        console.error('Failed to parse saved posts', e);
      }
    }
  }, []);

  const handleUpdatePosts = (newPosts: Post[]) => {
    setAllPosts(newPosts);
    localStorage.setItem('dashboardAdminPosts', JSON.stringify(newPosts));
  };

  // Categories extraction
  const categoriesList = [
    'Semua',
    'Perangkat Ajar',
    'IPS SMP',
    'Bank Soal',
    'SKD CPNS',
    'Tutorial EdTech',
    'Materi & Budaya'
  ];

  const filteredPosts = allPosts.filter(post => {
    const matchesSearch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      post.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (post.tags && post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))) ||
      (post.content && post.content.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = 
      selectedCategory === 'Semua' || 
      post.category.toLowerCase() === selectedCategory.toLowerCase() ||
      (selectedCategory === 'SKD CPNS' && (post.category.includes('CPNS') || post.category.includes('SKD'))) ||
      (selectedCategory === 'Perangkat Ajar' && (post.category.includes('Modul') || post.category.includes('Perangkat') || post.category.includes('Kurikulum'))) ||
      (selectedCategory === 'Tutorial EdTech' && (post.category.includes('Tutorial') || post.category.includes('EdTech'))) ||
      (selectedCategory === 'Materi & Budaya' && (post.category.includes('Materi') || post.category.includes('Budaya') || post.category.includes('Geografi')));

    return matchesSearch && matchesCategory;
  });

  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / postsPerPage));
  
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);

  useEffect(() => {
    setCurrentPage(1); // Reset page on filter/search change
  }, [searchQuery, selectedCategory]);

  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    const blogSection = document.getElementById('blog-posts');
    if (blogSection) {
      blogSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen selection:bg-cyan-100 text-slate-800">
      <motion.div className="fixed top-0 left-0 right-0 h-1.5 bg-linear-to-r from-cyan-600 via-indigo-600 to-rose-600 z-[60] origin-left" style={{ scaleX }} />
      <Nav onNavigate={handleNavigate} currentView={currentView} searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      
      <main>
        <AnimatePresence mode="wait">
          {currentView === 'admin' ? (
             <motion.div
              key="admin"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
             >
               {!isAdminAuthenticated ? (
                 <AdminLock 
                   onUnlock={() => setIsAdminAuthenticated(true)} 
                   onCancel={() => handleNavigate('home')} 
                 />
               ) : (
                 <DashboardAdmin 
                   posts={allPosts} 
                   onUpdatePosts={handleUpdatePosts} 
                   onExit={() => handleNavigate('home')} 
                 />
               )}
             </motion.div>
          ) : currentView === 'about' ? (
             <motion.div
              key="about"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
             >
               <AboutSection />
             </motion.div>
          ) : !selectedPost ? (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Hero />

              {/* Smart EdTech Assistant Tools Section */}
              <section className="py-32 max-w-7xl mx-auto px-6">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-20">
                  <div>
                    <span className="px-5 py-2 rounded-full bg-cyan-600/5 border border-cyan-600/10 text-cyan-700 text-[10px] font-black uppercase tracking-[0.4em] mb-4 inline-block">
                      Interactive Generator
                    </span>
                    <h2 className="text-5xl font-display font-black text-slate-900 tracking-tighter">
                      Smart <span className="bg-linear-to-r from-cyan-600 to-indigo-600 bg-clip-text text-transparent">EdTech Assistant.</span>
                    </h2>
                    <p className="text-slate-500 mt-4 text-xl font-medium">
                      Alat digital interaktif untuk mendukung produktivitas Guru IPS dan persiapan ujian.
                    </p>
                  </div>
                  <button 
                    onClick={() => {
                      const el = document.getElementById('blog-posts');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-8 py-4 bg-white border border-slate-200 rounded-2xl text-slate-900 font-bold hover:bg-slate-50 hover:border-cyan-600 transition-all flex items-center gap-2 shadow-sm cursor-pointer"
                  >
                    Jelajahi Bank Materi <ChevronRight size={18} />
                  </button>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  <ToolCard 
                    index={0} 
                    featured 
                    icon={Wand2} 
                    title="RPP AI Ultimate" 
                    desc="Generate Modul Ajar Kurikulum Merdeka otomatis berbasis Capaian Pembelajaran terbaru dalam hitungan detik." 
                    onClick={() => setSelectedTool('rpp')}
                  />
                  <ToolCard 
                    index={1} 
                    icon={Brain} 
                    title="Bank Soal HOTS" 
                    desc="Koleksi dan generator soal analisis C4-C6 bidang IPS untuk melatih nalar kritis siswa secara komprehensif." 
                    onClick={() => setSelectedTool('banksoal')}
                  />
                  <ToolCard 
                    index={2} 
                    icon={Laptop} 
                    title="Simulasi CBT" 
                    desc="Platform ujian online interaktif dengan timer, penilaian otomatis, dan pembahasan soal yang mendalam." 
                    onClick={() => setSelectedTool('cbt')}
                  />
                </div>
              </section>

              <SKDSection onOpenCbt={() => setSelectedTool('cbt')} />

              <AIBlogSection />
              
              {/* Blog Posts & Resources Section */}
              <section id="blog-posts" className="py-32 max-w-7xl mx-auto px-6 scroll-mt-20">
                <div className="text-center mb-16">
                  <span className="px-5 py-2 rounded-full bg-rose-600/5 border border-rose-600/10 text-rose-700 text-[10px] font-black uppercase tracking-[0.4em] mb-4 inline-block">
                    Pusat Literasi Guru IPS
                  </span>
                  <h2 className="text-5xl font-display font-black text-slate-900 tracking-tighter mb-4">
                    Latest <span className="bg-linear-to-r from-rose-600 to-indigo-600 bg-clip-text text-transparent">Insights & Materi.</span>
                  </h2>
                  <p className="text-slate-500 font-medium max-w-2xl mx-auto text-base">
                    Koleksi lengkap modul ajar, bank soal HOTS, ringkasan materi IPS SMP, tutorial teknologi edukasi, dan simulasi SKD CPNS.
                  </p>
                </div>

                {/* Category Filter Tabs with smooth animated layout */}
                <div className="flex flex-wrap items-center justify-center gap-2 mb-16 max-w-4xl mx-auto">
                  {categoriesList.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={cn(
                        "relative px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 cursor-pointer",
                        selectedCategory === cat
                          ? "text-white shadow-lg shadow-cyan-600/20"
                          : "bg-white text-slate-600 border border-slate-200 hover:border-cyan-600 hover:text-cyan-600"
                      )}
                    >
                      {selectedCategory === cat && (
                        <motion.div
                          layoutId="category-pill"
                          className="absolute inset-0 bg-linear-to-r from-cyan-600 to-indigo-600 rounded-full"
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-2">
                        {cat}
                      </span>
                    </button>
                  ))}
                </div>
                
                {currentPosts.length > 0 ? (
                  <motion.div 
                    key={`${selectedCategory}-${currentPage}-${searchQuery}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20"
                  >
                    {currentPosts.map((post, idx) => (
                      <PostCard 
                        key={post.id || idx} 
                        index={idx} 
                        {...post} 
                        onClick={() => {
                          setSelectedPost(post);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }} 
                      />
                    ))}
                  </motion.div>
                ) : (
                  <div className="py-20 text-center bg-white rounded-3xl border border-dashed border-slate-200 mb-20 max-w-2xl mx-auto">
                    <BookOpen size={48} className="mx-auto text-slate-300 mb-4" />
                    <h3 className="text-xl font-black text-slate-800 mb-2">Tidak ada materi ditemukan</h3>
                    <p className="text-slate-500 text-sm font-medium mb-6">
                      Coba gunakan kata kunci lain atau pilih kategori materi yang berbeda.
                    </p>
                    <button
                      onClick={() => { setSelectedCategory('Semua'); setSearchQuery(''); }}
                      className="px-6 py-3 bg-cyan-600 text-white text-xs font-bold rounded-xl hover:bg-cyan-700 transition-colors cursor-pointer"
                    >
                      Tampilkan Semua Materi
                    </button>
                  </div>
                )}

                {totalPages > 1 && (
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      onClick={() => paginate(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="w-11 h-11 flex items-center justify-center rounded-2xl bg-white border border-slate-200 text-slate-600 hover:text-cyan-600 hover:border-cyan-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm cursor-pointer"
                      title="Halaman Sebelumnya"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    
                    <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-3xl border border-slate-200">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                          key={page}
                          onClick={() => paginate(page)}
                          className={cn(
                            "w-9 h-9 rounded-xl font-black text-xs transition-all cursor-pointer",
                            currentPage === page 
                              ? "bg-linear-to-br from-cyan-600 to-indigo-600 text-white shadow-md scale-105" 
                              : "text-slate-500 hover:text-slate-900 hover:bg-white"
                          )}
                        >
                          {page}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="w-11 h-11 flex items-center justify-center rounded-2xl bg-white border border-slate-200 text-slate-600 hover:text-cyan-600 hover:border-cyan-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm cursor-pointer"
                      title="Halaman Berikutnya"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                )}
              </section>
            </motion.div>
          ) : (
            <motion.div
              key="detail"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="pt-32 pb-32 max-w-4xl mx-auto px-6"
            >
              <button 
                onClick={() => setSelectedPost(null)}
                className="mb-8 flex items-center gap-2 text-slate-500 hover:text-cyan-600 font-black uppercase text-xs tracking-widest transition-colors group cursor-pointer"
              >
                <div className="p-2.5 rounded-xl bg-white border border-slate-200 group-hover:border-cyan-600 group-hover:bg-cyan-50 transition-all">
                  <ChevronLeft size={16} />
                </div>
                Kembali ke Daftar Materi
              </button>

              <div className="aspect-video md:aspect-[21/9] rounded-[32px] md:rounded-[48px] overflow-hidden mb-8 md:mb-12 shadow-2xl border border-slate-100 relative group">
                <img 
                  src={selectedPost.image} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  alt={selectedPost.title} 
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 md:gap-6 mb-6 md:mb-8">
                <span className="px-4 py-1.5 bg-cyan-600/10 text-cyan-700 text-xs font-black uppercase tracking-widest rounded-full border border-cyan-600/20">
                  {selectedPost.category}
                </span>
                <span className="text-xs text-slate-400 font-bold uppercase tracking-widest flex items-center gap-2">
                  <Calendar size={14} className="text-cyan-600" /> {selectedPost.date}
                </span>
                <span className="text-xs text-slate-400 font-bold uppercase tracking-widest flex items-center gap-2">
                  <User size={14} className="text-cyan-600" /> {selectedPost.author}
                </span>
                <span className="text-xs text-slate-400 font-bold uppercase tracking-widest flex items-center gap-2">
                  <Clock size={14} className="text-indigo-600" /> {selectedPost.readTime || '5 Min Read'}
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-display font-black text-slate-900 leading-[1.15] mb-8 md:mb-10 tracking-tighter">
                {selectedPost.title}
              </h1>

              {selectedPost.tags && selectedPost.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-10">
                  {selectedPost.tags.map((tag: string, i: number) => (
                    <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg border border-slate-200">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              <div 
                className="prose prose-slate prose-lg max-w-none text-slate-700 font-normal leading-relaxed mb-16 md:mb-20 space-y-6"
                dangerouslySetInnerHTML={{ 
                  __html: selectedPost.content || `
                    <p>Era pendidikan abad 21 menuntut kita sebagai pendidik untuk terus bertransformasi. Melalui integrasi teknologi dan pendekatan pembelajaran bermakna, guru dapat memfasilitasi siswa untuk berpikir kritis, kreatif, dan mandiri dalam mengkaji fenomena sosial di sekitar mereka.</p>
                    <blockquote class="p-8 bg-slate-50 border-l-4 border-cyan-600 rounded-r-3xl italic font-display text-xl text-slate-800 my-6">"Pendidikan bukan sekadar transfer materi, melainkan menyalakan lentera keingintahuan dan membangun budi pekerti luhur."</blockquote>
                  ` 
                }}
              />

              <AuthorBio />

              {/* Related Posts Section */}
              <div className="mt-24 pt-16 border-t border-slate-200">
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-indigo-600/10 text-indigo-600">
                      <Layout size={24} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                        Artikel & Materi Terkait
                      </h3>
                      <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Rekomendasi bacaan untuk Anda</p>
                    </div>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {allPosts
                    .filter(p => (p.category === selectedPost.category || (p.tags && selectedPost.tags && p.tags.some((t: string) => selectedPost.tags.includes(t)))) && p.title !== selectedPost.title)
                    .slice(0, 3)
                    .map((post, idx) => (
                      <div key={idx} className="hover:-translate-y-2 transition-transform duration-300">
                        <PostCard 
                          index={idx} 
                          {...post} 
                          onClick={() => {
                            setSelectedPost(post);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }} 
                        />
                      </div>
                    ))}
                  {allPosts.filter(p => p.category === selectedPost.category && p.title !== selectedPost.title).length === 0 && (
                     <div className="lg:col-span-3 py-10 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                        <p className="text-slate-400 font-bold text-sm">Tidak ada artikel lain dalam kategori ini saat ini.</p>
                     </div>
                  )}
                </div>
              </div>

              <CommentSection postId={selectedPost.title} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Interactive Tool Modal Popup */}
      <InteractiveToolsModal
        toolType={selectedTool}
        onClose={() => setSelectedTool(null)}
      />

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="fixed bottom-24 right-8 z-40 w-12 h-12 bg-white/90 backdrop-blur-md border border-slate-200 text-slate-700 rounded-full shadow-lg flex items-center justify-center hover:bg-cyan-600 hover:text-white hover:border-cyan-600 transition-colors cursor-pointer"
            title="Kembali ke atas"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>

      <footer className="bg-white pt-28 pb-16 border-t border-slate-200 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-4 gap-16 mb-20">
            <div className="lg:col-span-2">
               <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-linear-to-br from-cyan-600 to-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-cyan-600/20">
                  <GraduationCap size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tighter">CATATAN GURU IPS</h3>
                  <p className="text-[10px] text-cyan-600 font-black tracking-[0.3em] uppercase">Educate, Empowering, Social & Nature</p>
                </div>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-8 max-w-md font-medium">
                Portal edukasi dan pusat literasi digital yang dikembangkan oleh Catur Pamungkas, S.Pd., Gr. untuk mendampingi guru dan peserta didik di seluruh Indonesia.
              </p>
              <div className="flex gap-3">
                {[
                  { icon: Youtube, url: 'https://youtube.com/@caturpamungkas' },
                  { icon: Instagram, url: 'https://instagram.com/catur_toer' },
                  { icon: Facebook, url: 'https://facebook.com/toer.pamungkas' },
                  { icon: Github, url: 'https://toer.my.id' }
                ].map((item, idx) => (
                  <a 
                    key={idx} 
                    href={item.url} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 hover:text-cyan-600 hover:bg-cyan-50 hover:border-cyan-600 transition-all"
                  >
                    <item.icon size={18} />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-slate-900 font-black text-xs uppercase tracking-widest mb-6">Menu Utama</h4>
              <ul className="space-y-3 text-slate-600 font-bold text-sm">
                <li><button onClick={() => { handleNavigate('home'); setSelectedCategory('Perangkat Ajar'); }} className="hover:text-cyan-600 transition-colors cursor-pointer">Perangkat Ajar Kurikulum Merdeka</button></li>
                <li><button onClick={() => { handleNavigate('home'); setSelectedCategory('Bank Soal'); }} className="hover:text-cyan-600 transition-colors cursor-pointer">Bank Soal HOTS & Asesmen</button></li>
                <li><button onClick={() => { handleNavigate('home'); setSelectedCategory('SKD CPNS'); }} className="hover:text-cyan-600 transition-colors cursor-pointer">Simulasi & Modul SKD CPNS</button></li>
                <li><button onClick={() => { handleNavigate('home'); setSelectedCategory('Tutorial EdTech'); }} className="hover:text-cyan-600 transition-colors cursor-pointer">Tutorial Teknologi Pembelajaran</button></li>
                <li><button onClick={() => handleNavigate('about')} className="hover:text-cyan-600 transition-colors cursor-pointer">Profil Catur Pamungkas, S.Pd., Gr.</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-slate-900 font-black text-xs uppercase tracking-widest mb-6">Aplikasi Interaktif</h4>
              <ul className="space-y-3 text-slate-600 font-bold text-sm">
                <li><button onClick={() => setSelectedTool('rpp')} className="hover:text-cyan-600 transition-colors flex items-center gap-2 cursor-pointer"><Wand2 size={14} className="text-cyan-600" /> RPP & Modul Ajar AI</button></li>
                <li><button onClick={() => setSelectedTool('banksoal')} className="hover:text-cyan-600 transition-colors flex items-center gap-2 cursor-pointer"><Brain size={14} className="text-indigo-600" /> Generator Soal HOTS</button></li>
                <li><button onClick={() => setSelectedTool('cbt')} className="hover:text-cyan-600 transition-colors flex items-center gap-2 cursor-pointer"><Laptop size={14} className="text-rose-600" /> Tryout CBT CAT BKN</button></li>
                <li><a href="https://toer.my.id" target="_blank" rel="noreferrer" className="hover:text-cyan-600 transition-colors flex items-center gap-2"><ExternalLink size={14} /> Website Resmi toer.my.id</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-slate-500">
            <p>
              &#169; {new Date().getFullYear()} Catatan Guru IPS &#8212; Dikelola oleh Catur Pamungkas, S.Pd., Gr.
            </p>
            <p className="text-[11px] text-slate-400 font-medium">
              Tema Blogger & Portal Web 100% Valid XML Standar W3C
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Action Button for Fixed Theme */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
        className="fixed bottom-8 right-8 z-[100] group"
      >
        <div className="absolute -top-32 right-0 w-80 p-6 bg-white/95 backdrop-blur-md rounded-3xl border border-slate-200 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none mb-4 shadow-2xl">
           <h4 className="text-slate-900 font-black text-xs uppercase tracking-wider mb-2 flex items-center gap-2">
             <CheckCircle2 size={14} className="text-emerald-500" /> Tema Blogger Valid 100%
           </h4>
           <p className="text-xs text-slate-600 leading-relaxed font-medium">
             File XML tema telah disesuaikan dengan konversi entitas HTML ke XML murni (&copy; &#8594; &#169;, &amp; &#8594; &amp;amp;) dan siap diupload ke Blogger tanpa error parsing.
           </p>
        </div>
        <a 
          href="/fixed-blogger-theme.xml" 
          download 
          className="w-14 h-14 rounded-full bg-slate-900 text-white flex items-center justify-center shadow-2xl hover:bg-cyan-600 transition-all transform hover:scale-110 relative"
          title="Download File XML Tema Blogger"
        >
          <div className="absolute inset-0 rounded-full animate-ping bg-cyan-600/30 group-hover:hidden" />
          <ExternalLink size={22} />
        </a>
      </motion.div>
    </div>
  );
}
