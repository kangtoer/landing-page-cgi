import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Wand2, Brain, Laptop, Sparkles, CheckCircle2, Copy, Check, RefreshCw, Trophy, ArrowRight, BookOpen } from 'lucide-react';

interface InteractiveToolsModalProps {
  toolType: 'rpp' | 'banksoal' | 'cbt' | null;
  onClose: () => void;
}

export default function InteractiveToolsModal({ toolType, onClose }: InteractiveToolsModalProps) {
  // State for RPP Generator
  const [rppGrade, setRppGrade] = useState('Kelas 7 (Fase D)');
  const [rppTopic, setRppTopic] = useState('Keberagaman Lingkungan Sekitar & Potensi Ekonomi');
  const [rppDuration, setRppDuration] = useState('2 JP (2 x 40 Menit)');
  const [generatedRpp, setGeneratedRpp] = useState<string | null>(null);
  const [isGeneratingRpp, setIsGeneratingRpp] = useState(false);
  const [copiedRpp, setCopiedRpp] = useState(false);

  // State for Bank Soal HOTS
  const [soalCategory, setSoalCategory] = useState<'all' | 'C4' | 'C5' | 'C6'>('all');
  const [selectedSoalAnswer, setSelectedSoalAnswer] = useState<{ [key: number]: number }>({});
  const [showExplanation, setShowExplanation] = useState<{ [key: number]: boolean }>({});

  // State for CBT Simulation
  const [currentCbtStep, setCurrentCbtStep] = useState<'intro' | 'quiz' | 'result'>('intro');
  const [cbtAnswers, setCbtAnswers] = useState<{ [key: number]: number }>({});
  const [cbtSubmitted, setCbtSubmitted] = useState(false);

  if (!toolType) return null;

  const handleGenerateRpp = () => {
    setIsGeneratingRpp(true);
    setTimeout(() => {
      setGeneratedRpp(`
# MODUL AJAR KURIKULUM MERDEKA
**Mata Pelajaran:** Ilmu Pengetahuan Sosial (IPS)
**Fase / Kelas:** ${rppGrade}
**Topik Utama:** ${rppTopic}
**Alokasi Waktu:** ${rppDuration}
**Penyusun:** Catur Pamungkas, S.Pd., Gr.

---

### A. Capaian Pembelajaran (CP)
Peserta didik memahami keberagaman kondisi geografis Indonesia, dinamika sosial kependudukan, serta mampu menganalisis interaksi manusia dengan lingkungan dalam pemenuhan kebutuhan ekonomi berkelanjutan.

### B. Profil Pelajar Pancasila
- **Bernalar Kritis:** Mampu memproses informasi dan menganalisis relasi sebab-akibat fenomena sosial.
- **Gotong Royong:** Mampu bekerja sama dalam investigasi kelompok dan diskusi reflektif.
- **Kreatif:** Mampu menyajikan gagasan solusi krisis lingkungan dalam bentuk infografis.

### C. Alur Kegiatan Pembelajaran
1. **Kegiatan Pendahuluan (15 Menit):**
   - Guru membuka kelas dengan salam, doa, dan apersepsi kontekstual melalui tayangan peta digital lingkungan sekitar.
   - Menyampaikan tujuan pembelajaran dan memantik nalar siswa dengan pertanyaan pemantik: *"Bagaimana kondisi alam di daerah kita memengaruhi mata pencaharian warga sekitar?"*

2. **Kegiatan Inti (50 Menit):**
   - **Eksplorasi:** Siswa secara berkelompok mengamati data potensi sumber daya alam lokal.
   - **Kolaborasi:** Siswa menyusun peta pikiran (mind-map) interaksi pemanfaatan lingkungan.
   - **Presentasi & Diskusi:** Masing-masing kelompok mempresentasikan hasil temuan dan saling menanggapi dengan panduan rubrik asesmen.

3. **Kegiatan Penutup (15 Menit):**
   - Siswa bersama guru menyimpulkan poin-poin utama pembelajaran.
   - Melakukan asesmen formatif cepat (Exit Ticket digital) dan refleksi emosi belajar.
   - Guru memberikan umpan balik konstruktif dan menutup dengan doa.
      `);
      setIsGeneratingRpp(false);
    }, 1200);
  };

  const sampleSoalHOTS = [
    {
      id: 1,
      level: 'C4 (Analisis)',
      question: 'Data menunjukkan bahwa pembukaan jalan tol baru di suatu wilayah pedesaan memicu peningkatan harga tanah, namun di sisi lain menyebabkan berkurangnya lahan sawah produktif. Dampak sosiologis jangka panjang yang paling mungkin terjadi pada komunitas petani lokal adalah...',
      options: [
        'A. Petani langsung beralih profesi menjadi investor properti',
        'B. Terjadinya pergeseran struktur mata pencaharian dari agraris ke sektor jasa dan buruh harian',
        'C. Produktivitas padi meningkat karena mobilitas pupuk semakin cepat',
        'D. Hilangnya tradisi gotong royong secara instan dalam 1 bulan'
      ],
      correct: 1,
      explanation: 'Alih fungsi lahan pertanian menjadi non-pertanian menyebabkan petani kehilangan modal produksi utama (tanah), sehingga mereka mengalami pergeseran struktur mata pencaharian ke sektor informal/jasa (C4 Analisis Hubungan Sosial-Ekonomi).'
    },
    {
      id: 2,
      level: 'C5 (Evaluasi)',
      question: 'Di era globalisasi budaya, anak muda cenderung lebih menggemari musik dan kuliner mancanegara dibanding kesenian tradisional lokal. Strategi pelestarian budaya lokal yang paling efektif dan adaptif menurut prinsip sosiologis adalah...',
      options: [
        'A. Melarang seluruh siaran konser musisi luar negeri di televisi',
        'B. Mewajibkan seluruh siswa berpakaian adat setiap hari ke sekolah',
        'C. Melakukan revitalisasi dan fusi kesenian lokal dengan media digital modern yang dekat dengan Gen-Z',
        'D. Menutup akses internet bagi anak di bawah usia 17 tahun'
      ],
      correct: 2,
      explanation: 'Strategi pelestarian budaya yang berkelanjutan di era keterbukaan informasi adalah adaptasi dan kontekstualisasi (fusi budaya dan digitalisasi), bukan isolasi atau pemaksaan restriktif (C5 Evaluasi Strategi).'
    },
    {
      id: 3,
      level: 'C6 (Kreasi/Solutif)',
      question: 'Sebuah kawasan pesisir mengalami abrasi parah akibat hilangnya hutan mangrove dan kenaikan air laut. Gagasan program berbasis pemberdayaan masyarakat yang mengintegrasikan ekonomi dan ekologi adalah...',
      options: [
        'A. Membangun tanggul beton raksasa dengan mengusir seluruh nelayan',
        'B. Mengembangkan Ekowisata Mangrove Edukatif terpadu dengan budidaya kepiting bakau ramah lingkungan',
        'C. Mengalihkan seluruh nelayan menjadi penambang pasir laut',
        'D. Menunggu bantuan kapal penangkap ikan dari pemerintah pusat'
      ],
      correct: 1,
      explanation: 'Program Ekowisata Mangrove menggabungkan restorasi ekosistem laut (konservasi) sekaligus membuka sumber pendapatan baru bagi warga nelayan (C6 Kreasi Solusi Berkelanjutan).'
    }
  ];

  const cbtQuestions = [
    {
      id: 1,
      category: 'TWK (Pancasila & Integritas)',
      question: 'Pengamalan nilai sila ke-2 Pancasila "Kemanusiaan yang adil dan beradab" dalam konteks tugas pelayanan publik seorang ASN tercermin pada tindakan...',
      options: [
        'A. Mengutamakan pelayanan kepada keluarga pejabat daerah terlebih dahulu',
        'B. Melayani seluruh warga masyarakat tanpa diskriminasi latar belakang suku, agama, dan status sosial',
        'C. Menolak menerima kritik masyarakat demi menjaga wibawa instansi',
        'D. Memungut biaya tambahan sukarela untuk mempercepat proses berkas'
      ],
      correct: 1,
      score: 5
    },
    {
      id: 2,
      category: 'TIU (Penalaran Silogisme)',
      question: 'Semua guru profesional memiliki sertifikat pendidik. Sebagian guru di Kabupaten Kebumen aktif menulis di media digital. Kesimpulan yang sah adalah...',
      options: [
        'A. Semua yang aktif menulis di media digital adalah guru profesional',
        'B. Sebagian guru di Kabupaten Kebumen yang memiliki sertifikat pendidik aktif menulis di media digital',
        'C. Guru yang tidak memiliki sertifikat pendidik tidak boleh menulis di media digital',
        'D. Semua guru di Kabupaten Kebumen pasti memiliki sertifikat pendidik'
      ],
      correct: 1,
      score: 5
    },
    {
      id: 3,
      category: 'TIU (Deret Angka)',
      question: 'Berapakah angka lanjutan dari pola deret berikut: 3, 7, 15, 31, 63, ... ?',
      options: [
        'A. 124',
        'B. 127',
        'C. 135',
        'D. 142'
      ],
      correct: 1, // 63 * 2 + 1 = 127
      score: 5
    },
    {
      id: 4,
      category: 'TKP (Pelayanan Publik & TIK)',
      question: 'Instansi tempat Anda bekerja meluncurkan aplikasi pelayanan publik baru secara daring, namun banyak masyarakat lansia yang kesulitan mengoperasikannya. Sikap Anda adalah...',
      options: [
        'A. Menyarankan mereka meminta tolong kepada anak muda di rumah saja',
        'B. Menyediakan pojok asistensi ramah lansia dan membimbing mereka dengan sabar hingga tuntas',
        'C. Menutup aplikasi tersebut dan kembali ke cara manual sepenuhnya',
        'D. Membiarkan mereka mengantre lama karena sudah ada petunjuk di banner'
      ],
      correct: 1,
      score: 5
    }
  ];

  const calculateCbtScore = () => {
    let score = 0;
    cbtQuestions.forEach((q) => {
      if (cbtAnswers[q.id] === q.correct) {
        score += q.score * 5; // scaled to realistic 100 pt
      }
    });
    return score;
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-900/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-[36px] md:rounded-[48px] shadow-2xl border border-slate-100 w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden relative"
        >
          {/* Header */}
          <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-cyan-600/10 text-cyan-600">
                {toolType === 'rpp' && <Wand2 size={24} />}
                {toolType === 'banksoal' && <Brain size={24} />}
                {toolType === 'cbt' && <Laptop size={24} />}
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
                  {toolType === 'rpp' && 'Generator RPP & Modul Ajar AI'}
                  {toolType === 'banksoal' && 'Bank Soal HOTS IPS SMP Interaktif'}
                  {toolType === 'cbt' && 'Simulasi CAT SKD CPNS & CBT Mini'}
                </h3>
                <p className="text-xs font-bold text-slate-400">
                  {toolType === 'rpp' && 'Kurikulum Merdeka - Edisi Guru Digital Indonesia'}
                  {toolType === 'banksoal' && 'Taksonomi Bloom Revisi (Level C4, C5, C6)'}
                  {toolType === 'cbt' && 'Sistem Ujian Berbasis Komputer Standar BKN'}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors shadow-sm"
            >
              <X size={20} />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-6 md:p-8 overflow-y-auto flex-1 space-y-6">
            {/* TOOL 1: RPP GENERATOR */}
            {toolType === 'rpp' && (
              <div className="space-y-6">
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Kelas / Fase</label>
                    <select
                      value={rppGrade}
                      onChange={(e) => setRppGrade(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-xs text-slate-800 focus:border-cyan-600 outline-none transition-colors"
                    >
                      <option>Kelas 7 (Fase D)</option>
                      <option>Kelas 8 (Fase D)</option>
                      <option>Kelas 9 (Fase D)</option>
                      <option>PPKn Kelas 7</option>
                      <option>Geografi SMA Kelas 12</option>
                    </select>
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Topik Pembelajaran</label>
                    <input
                      type="text"
                      value={rppTopic}
                      onChange={(e) => setRppTopic(e.target.value)}
                      placeholder="Contoh: Interaksi Antarruang & Potensi Maritim"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-xs text-slate-800 focus:border-cyan-600 outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={handleGenerateRpp}
                    disabled={isGeneratingRpp}
                    className="px-6 py-3 bg-linear-to-r from-cyan-600 to-indigo-600 text-white rounded-xl font-black text-xs uppercase tracking-wider shadow-lg shadow-cyan-600/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2 disabled:opacity-50"
                  >
                    {isGeneratingRpp ? (
                      <>
                        <RefreshCw size={16} className="animate-spin" /> Merumuskan Modul...
                      </>
                    ) : (
                      <>
                        <Sparkles size={16} /> Generate Modul Ajar Instant
                      </>
                    )}
                  </button>
                </div>

                {generatedRpp && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 p-6 bg-slate-50 rounded-3xl border border-slate-200 relative group"
                  >
                    <div className="flex items-center justify-between mb-4 border-b border-slate-200 pb-3">
                      <span className="text-[10px] font-black uppercase tracking-widest text-cyan-700 bg-cyan-100 px-3 py-1 rounded-full">
                        Draf Modul Ajar Siap Pakai
                      </span>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(generatedRpp);
                          setCopiedRpp(true);
                          setTimeout(() => setCopiedRpp(false), 2000);
                        }}
                        className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 flex items-center gap-1.5 shadow-sm transition-all"
                      >
                        {copiedRpp ? (
                          <>
                            <Check size={14} className="text-green-600" /> Tersalin!
                          </>
                        ) : (
                          <>
                            <Copy size={14} /> Salin Draf
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="font-sans text-xs text-slate-700 whitespace-pre-wrap leading-relaxed max-h-96 overflow-y-auto">
                      {generatedRpp}
                    </pre>
                  </motion.div>
                )}
              </div>
            )}

            {/* TOOL 2: BANK SOAL HOTS */}
            {toolType === 'banksoal' && (
              <div className="space-y-6">
                <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-400 mr-2">Filter Tingkat Kognitif:</span>
                  {(['all', 'C4', 'C5', 'C6'] as const).map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => setSoalCategory(lvl)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        soalCategory === lvl
                          ? 'bg-slate-900 text-white shadow-md'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {lvl === 'all' ? 'Semua Level' : `Level ${lvl}`}
                    </button>
                  ))}
                </div>

                <div className="space-y-6">
                  {sampleSoalHOTS
                    .filter((s) => (soalCategory === 'all' ? true : s.level.startsWith(soalCategory)))
                    .map((item, qIdx) => (
                      <div key={item.id} className="p-6 bg-slate-50 rounded-3xl border border-slate-200/80 space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="px-3 py-1 bg-cyan-100 text-cyan-800 text-[10px] font-black uppercase rounded-lg">
                            Soal #{qIdx + 1} • {item.level}
                          </span>
                        </div>
                        <p className="text-sm font-bold text-slate-900 leading-relaxed">{item.question}</p>
                        
                        <div className="space-y-2">
                          {item.options.map((opt, optIdx) => (
                            <button
                              key={optIdx}
                              onClick={() => setSelectedSoalAnswer({ ...selectedSoalAnswer, [item.id]: optIdx })}
                              className={`w-full text-left p-3.5 rounded-2xl text-xs font-medium border transition-all flex items-center justify-between ${
                                selectedSoalAnswer[item.id] === optIdx
                                  ? optIdx === item.correct
                                    ? 'bg-green-50 border-green-300 text-green-900 font-bold'
                                    : 'bg-rose-50 border-rose-300 text-rose-900 font-bold'
                                  : 'bg-white border-slate-200 text-slate-700 hover:border-cyan-500'
                              }`}
                            >
                              <span>{opt}</span>
                              {selectedSoalAnswer[item.id] === optIdx && (
                                <span>{optIdx === item.correct ? '✅ Benar' : '❌ Salah'}</span>
                              )}
                            </button>
                          ))}
                        </div>

                        <div className="pt-2">
                          <button
                            onClick={() => setShowExplanation({ ...showExplanation, [item.id]: !showExplanation[item.id] })}
                            className="text-xs font-bold text-cyan-600 hover:text-cyan-700 underline"
                          >
                            {showExplanation[item.id] ? 'Sembunyikan Pembahasan' : 'Lihat Kunci & Pembahasan HOTS'}
                          </button>
                          {showExplanation[item.id] && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              className="mt-3 p-4 bg-white rounded-2xl border border-cyan-100 text-xs text-slate-600 leading-relaxed font-medium"
                            >
                              <strong>Pembahasan:</strong> {item.explanation}
                            </motion.div>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* TOOL 3: CBT SIMULATION */}
            {toolType === 'cbt' && (
              <div>
                {currentCbtStep === 'intro' && (
                  <div className="text-center py-10 max-w-lg mx-auto space-y-6">
                    <div className="w-20 h-20 bg-linear-to-br from-cyan-600 to-indigo-600 text-white rounded-3xl mx-auto flex items-center justify-center shadow-xl">
                      <Trophy size={40} />
                    </div>
                    <div>
                      <h4 className="text-2xl font-black text-slate-900">Simulasi Singkat SKD CAT</h4>
                      <p className="text-sm text-slate-500 mt-2 font-medium">
                        Uji kemampuan TWK, TIU, dan TKP Anda dalam format 4 soal latihan kilat berstandar CAT BKN.
                      </p>
                    </div>
                    <button
                      onClick={() => setCurrentCbtStep('quiz')}
                      className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-cyan-600 transition-all shadow-xl"
                    >
                      Mulai Simulasi Sekarang
                    </button>
                  </div>
                )}

                {currentCbtStep === 'quiz' && (
                  <div className="space-y-6">
                    {cbtQuestions.map((q, idx) => (
                      <div key={q.id} className="p-6 bg-slate-50 rounded-3xl border border-slate-200 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-[10px] font-black rounded-lg uppercase">
                            {q.category}
                          </span>
                          <span className="text-xs font-bold text-slate-400">Nomor {idx + 1} dari 4</span>
                        </div>
                        <p className="text-sm font-bold text-slate-900 leading-relaxed">{q.question}</p>
                        <div className="space-y-2">
                          {q.options.map((opt, oIdx) => (
                            <button
                              key={oIdx}
                              onClick={() => setCbtAnswers({ ...cbtAnswers, [q.id]: oIdx })}
                              className={`w-full text-left p-3.5 rounded-2xl text-xs font-medium border transition-all ${
                                cbtAnswers[q.id] === oIdx
                                  ? 'bg-indigo-600 text-white border-indigo-600 font-bold shadow-md'
                                  : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-400'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}

                    <div className="flex justify-end pt-4">
                      <button
                        onClick={() => {
                          setCbtSubmitted(true);
                          setCurrentCbtStep('result');
                        }}
                        disabled={Object.keys(cbtAnswers).length < cbtQuestions.length}
                        className="px-8 py-4 bg-linear-to-r from-green-600 to-emerald-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-40"
                      >
                        Kirim & Lihat Hasil Ujian
                      </button>
                    </div>
                  </div>
                )}

                {currentCbtStep === 'result' && (
                  <div className="text-center py-12 space-y-6">
                    <div className="w-24 h-24 bg-green-50 text-green-600 border border-green-200 rounded-full mx-auto flex items-center justify-center shadow-lg">
                      <CheckCircle2 size={48} />
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-green-700 bg-green-100 px-4 py-1.5 rounded-full">
                        Simulasi Selesai
                      </span>
                      <h4 className="text-4xl font-black text-slate-900 mt-4">
                        Skor Anda: {calculateCbtScore()} / 100
                      </h4>
                      <p className="text-sm text-slate-600 mt-2 font-medium max-w-md mx-auto">
                        {calculateCbtScore() >= 75
                          ? '🎉 Luar biasa! Pemahaman Anda terhadap materi TWK, TIU, dan TKP sudah sangat solid di atas nilai ambang batas!'
                          : 'Teruslah berlatih secara berkala untuk mempertajam intuisi logika dan manajemen waktu pengerjaan.'}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setCbtAnswers({});
                        setCbtSubmitted(false);
                        setCurrentCbtStep('quiz');
                      }}
                      className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-slate-800 transition-all shadow-md"
                    >
                      Ulangi Simulasi
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
