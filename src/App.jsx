import React, { useState } from 'react';
import { BookOpen, PlayCircle, Monitor, Database, Shield, Brain, Code, Terminal, Layers, GraduationCap, Menu, X, ChevronRight, FileText } from 'lucide-react';

const curriculumData = [
  {
    semester: 1,
    title: "Fondasi & Dasar",
    description: "Membangun pola pikir algoritmik dan pengenalan sintaks.",
    subjects: [
      { name: "Dasar Pemrograman", category: "Programming", desc: "Pengenalan variabel, tipe data, loop, dan logic dasar.", icon: Terminal }
    ]
  },
  {
    semester: 2,
    title: "Logika & Sistem",
    description: "Memahami bagaimana komputer bekerja dari sisi hardware dan data.",
    subjects: [
      { name: "Sistem Digital", category: "Hardware", desc: "Gerbang logika, biner, dan rangkaian digital.", icon: Monitor },
      { name: "Arsitektur Komputer", category: "Hardware", desc: "Struktur CPU, memori, dan instruksi mesin.", icon: Layers },
      { name: "Basis Data", category: "Data", desc: "Konsep database relasional dan SQL dasar.", icon: Database },
      { name: "Logika Informatika", category: "Theory", desc: "Logika proposisional dan predikat untuk komputasi.", icon: Brain }
    ]
  },
  {
    semester: 3,
    title: "Struktur & Objek",
    description: "Mendalami struktur data kompleks dan paradigma OOP.",
    subjects: [
      { name: "Algoritma & Strukdat", category: "Programming", desc: "Sorting, searching, stack, queue, tree, graph.", icon: Code },
      { name: "Sistem Operasi", category: "System", desc: "Manajemen proses, memori, dan file system.", icon: Monitor },
      { name: "PBO (OOP)", category: "Programming", desc: "Class, object, inheritance, polymorphism.", icon: Layers },
      { name: "Data Warehouse", category: "Data", desc: "Penyimpanan data skala besar untuk analisis.", icon: Database }
    ]
  },
  {
    semester: 4,
    title: "Teori & Kecerdasan",
    description: "Mulai masuk ke teori komputasi lanjut dan AI.",
    subjects: [
      { name: "Teori Bahasa & Otomata", category: "Theory", desc: "Finite automata, grammar, dan mesin turing.", icon: BookOpen },
      { name: "RPL", category: "Engineering", desc: "SDLC, agile, dan manajemen kebutuhan software.", icon: Layers },
      { name: "Kecerdasan Buatan (AI)", category: "AI", desc: "Konsep dasar AI, searching, dan knowledge base.", icon: Brain }
    ]
  },
  {
    semester: 5,
    title: "Web & Keamanan",
    description: "Pengembangan aplikasi modern dan keamanannya.",
    subjects: [
      { name: "Keamanan Info & Jar.", category: "Security", desc: "Kriptografi, keamanan jaringan, dan etika hacking.", icon: Shield },
      { name: "Pemrograman Web", category: "Dev", desc: "Frontend, Backend, API, dan framework web.", icon: Monitor },
      { name: "Manajemen Basis Data", category: "Data", desc: "Optimasi query, transaksi, dan database non-relasional.", icon: Database }
    ]
  },
  {
    semester: 6,
    title: "Manajemen & Sistem",
    description: "Mengelola proyek skala besar dan sistem informasi.",
    subjects: [
      { name: "Manajemen Proyek PL", category: "Management", desc: "Planning, estimation, risk management proyek IT.", icon: BookOpen },
      { name: "Sistem Informasi", category: "System", desc: "Analisis dan desain sistem informasi korporat.", icon: Layers }
    ]
  },
  {
    semester: 7,
    title: "Spesialisasi & Advanced",
    description: "Materi tingkat lanjut dan pengembangan spesifik.",
    subjects: [
      { name: "PL Spesifik Domain", category: "Engineering", desc: "Software untuk industri spesifik (medis, finansial).", icon: Code },
      { name: "Data Mining", category: "Data", desc: "Ekstraksi pola dari data besar.", icon: Database },
      { name: "Machine Learning", category: "AI", desc: "Supervised dan unsupervised learning.", icon: Brain },
      { name: "Pengembangan Mobile", category: "Dev", desc: "Android/iOS development dan cross-platform.", icon: Monitor }
    ]
  },
  {
    semester: 8,
    title: "Expertise",
    description: "Puncak pembelajaran dan sistem pakar.",
    subjects: [
      { name: "Expert System", category: "AI", desc: "Sistem berbasis aturan dan inferensi pengetahuan.", icon: Brain }
    ]
  }
];

export default function App() {
  const [activeSemester, setActiveSemester] = useState(1);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  const currentData = curriculumData.find(d => d.semester === activeSemester);

  const handleVideoClick = (subjectName) => {
    const searchQuery = encodeURIComponent(`Tutorial kuliah ${subjectName} Indonesia`);
    window.open(`https://www.youtube.com/results?search_query=${searchQuery}`, '_blank');
  };

  const handleModuleClick = (subjectName) => {
    const searchQuery = encodeURIComponent(`Modul kuliah ${subjectName} filetype:pdf`);
    window.open(`https://www.google.com/search?q=${searchQuery}`, '_blank');
  };

  const LogoHimpunan = ({ size = "w-10 h-10" }) => {
    if (imgError) {
      return (
        <div className={`${size} bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-900/50`}>
          <GraduationCap size={20} />
        </div>
      );
    }
    return (
      <img 
        src="/assets/images/LOGO_HMIF_STTCIPASUNG.png"
        alt="Logo HMIF" 
        className={`${size} object-contain`}
        onError={() => setImgError(true)}
      />
    );
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-800 overflow-hidden">
      
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside className={`
        fixed lg:static inset-y-0 left-0 z-30
        w-72 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        flex flex-col shadow-xl
      `}>
        <div className="p-6 border-b border-slate-700 flex items-center justify-between bg-slate-950">
          <div className="flex items-center gap-3">
            <LogoHimpunan size="w-10 h-10" />
            
            <div>
              <h1 className="text-lg font-bold text-blue-400 tracking-tight leading-none">HMIF</h1>
              <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mt-1">Divisi Minat & Bakat</p>
            </div>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {curriculumData.map((data) => (
            <button
              key={data.semester}
              onClick={() => {
                setActiveSemester(data.semester);
                setIsSidebarOpen(false);
              }}
              className={`w-full flex items-center p-3 rounded-lg transition-all duration-200 group ${
                activeSemester === data.semester
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40 ring-1 ring-blue-500'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <div className={`w-8 h-8 rounded-md flex items-center justify-center mr-3 font-bold text-sm transition-transform group-hover:scale-105 ${
                 activeSemester === data.semester ? 'bg-white text-blue-600 shadow-sm' : 'bg-slate-800 text-slate-400 group-hover:bg-slate-700'
              }`}>
                {data.semester}
              </div>
              <div className="text-left flex-1">
                <span className="block font-medium">Semester {data.semester}</span>
              </div>
              {activeSemester === data.semester && <ChevronRight size={16} className="text-blue-200" />}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800 bg-slate-950">
          <div className="bg-slate-900 rounded-lg p-3 text-xs text-slate-500 text-center border border-slate-800">
            &copy; 2025 HMIF <br/> Together We Code.
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 p-4 lg:px-8 lg:py-4 flex items-center justify-between shadow-sm z-10 sticky top-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
            >
              <Menu size={24} />
            </button>
            
            <div className="flex items-center gap-3">
              <div className="lg:hidden">
                 <LogoHimpunan size="w-8 h-8" />
              </div>

              <h2 className="text-xl lg:text-2xl font-bold text-slate-800 flex items-center gap-2">
                <span className="hidden lg:flex items-center gap-2">
                  <GraduationCap className="text-blue-600" />
                  Modul Pembelajaran
                </span>
                <span className="lg:hidden text-lg">Modul Ajar</span>
              </h2>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-sm text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Kurikulum Terbaru
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 lg:p-8 scroll-smooth">
          <div className="max-w-6xl mx-auto pb-10">
            
            <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 lg:p-10 text-white shadow-xl shadow-blue-900/20 mb-8 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-900/30">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl"></div>
              
              <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="max-w-xl">
                  <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-medium mb-3 border border-white/20 text-blue-100">
                    Fokus Pembelajaran
                  </span>
                  <h1 className="text-3xl lg:text-4xl font-bold mb-2 tracking-tight">Semester {currentData.semester}</h1>
                  <h2 className="text-xl lg:text-2xl text-blue-100 font-light">{currentData.title}</h2>
                  <p className="mt-4 text-blue-50/90 leading-relaxed border-l-2 border-blue-400 pl-4">
                    {currentData.description}
                  </p>
                </div>
                <div className="hidden md:block opacity-20 transform rotate-12 scale-125 mr-4">
                  <BookOpen size={120} className="text-white" />
                </div>
              </div>
            </div>

            <h3 className="text-lg font-bold text-slate-700 mb-6 flex items-center gap-2">
              <Layers size={20} className="text-slate-400" />
              Mata Kuliah Tersedia
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentData.subjects.map((subject, idx) => (
                <div 
                  key={idx} 
                  className="group bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 hover:border-blue-300 transition-all duration-300 flex flex-col overflow-hidden"
                >
                  <div className="p-6 flex-1">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm">
                        <subject.icon size={24} />
                      </div>
                      <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md border ${
                        subject.category === 'Programming' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' : 
                        subject.category === 'Hardware' ? 'bg-orange-50 text-orange-600 border-orange-100' :
                        subject.category === 'Data' ? 'bg-cyan-50 text-cyan-600 border-cyan-100' :
                        subject.category === 'AI' ? 'bg-purple-50 text-purple-600 border-purple-100' :
                        'bg-slate-50 text-slate-600 border-slate-200'
                      }`}>
                        {subject.category}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
                      {subject.name}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {subject.desc}
                    </p>
                  </div>
                  
                  <div className="p-4 border-t border-slate-100 bg-slate-50/50 group-hover:bg-white transition-colors grid grid-cols-2 gap-3">
                    
                    <button 
                      onClick={() => handleVideoClick(subject.name)}
                      className="flex items-center justify-center gap-2 py-2 px-3 bg-blue-50 text-blue-600 border border-blue-100 rounded-lg text-xs font-semibold hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all group/btn"
                    >
                      <PlayCircle size={16} className="group-hover/btn:scale-110 transition-transform"/>
                      <span>Video</span>
                    </button>

                    <button 
                      onClick={() => handleModuleClick(subject.name)}
                      className="flex items-center justify-center gap-2 py-2 px-3 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-lg text-xs font-semibold hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all group/btn"
                    >
                      <FileText size={16} className="group-hover/btn:scale-110 transition-transform" />
                      <span>Modul</span>
                    </button>

                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}