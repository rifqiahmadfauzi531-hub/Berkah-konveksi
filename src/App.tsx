import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, MessageCircle, ChevronRight, CheckCircle2, 
  MapPin, Clock, Truck, ShieldCheck, Star, 
  ChevronDown, ArrowRight, ArrowUpRight, Check
} from 'lucide-react';
import { useState, FormEvent } from 'react';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const WA_NUMBER = "6281234567890";
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=Halo%20Berkah%20Konveksi,%20saya%20ingin%20konsultasi%20produksi%20pakaian.`;

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <span className="font-serif font-bold text-2xl tracking-tighter text-brand">
              BERKAH<span className="text-gold">.</span>
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-sm font-medium text-gray-600 hover:text-brand transition-colors uppercase tracking-wider">Layanan</a>
            <a href="#portfolio" className="text-sm font-medium text-gray-600 hover:text-brand transition-colors uppercase tracking-wider">Portofolio</a>
            <a href="#about" className="text-sm font-medium text-gray-600 hover:text-brand transition-colors uppercase tracking-wider">Keunggulan</a>
            <a href="#contact" className="text-sm font-medium text-gray-600 hover:text-brand transition-colors uppercase tracking-wider">Kontak</a>
            <a 
              href={WA_LINK} 
              target="_blank" 
              rel="noreferrer"
              className="bg-brand text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-black transition-colors flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Konsultasi
            </a>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-900">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100"
          >
            <div className="px-4 pt-2 pb-6 space-y-4 flex flex-col">
              <a href="#services" onClick={() => setIsOpen(false)} className="block text-base font-medium text-gray-900 py-2">Layanan</a>
              <a href="#portfolio" onClick={() => setIsOpen(false)} className="block text-base font-medium text-gray-900 py-2">Portofolio</a>
              <a href="#about" onClick={() => setIsOpen(false)} className="block text-base font-medium text-gray-900 py-2">Keunggulan</a>
              <a href={WA_LINK} className="bg-brand text-white text-center px-6 py-3 rounded-full text-sm font-medium flex items-center justify-center gap-2 mt-4">
                <MessageCircle className="w-4 h-4" />
                Chat WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-fdfdfc">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          <motion.div 
            className="lg:col-span-6 text-center lg:text-left"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 text-gold border border-gold/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-gold"></span>
              <span className="text-xs font-semibold uppercase tracking-widest">Pabrik Garmen & Konveksi</span>
            </motion.div>
            <motion.h1 variants={fadeIn} className="text-5xl sm:text-6xl lg:text-7xl font-serif font-semibold tracking-tight text-brand leading-[1.1] mb-6">
              Konveksi Kualitas <span className="italic text-gold">Premium</span> Skala Besar.
            </motion.h1>
            <motion.p variants={fadeIn} className="text-lg lg:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              BERKAH KONVEKSI membantu bisnis, sekolah, komunitas, dan brand clothing mendapatkan hasil jahitan rapi, bahan premium, dan pengerjaan tepat waktu.
            </motion.p>
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a href="#contact" className="w-full sm:w-auto bg-brand text-white px-8 py-4 rounded-full font-medium hover:bg-black transition-all hover:scale-105 inline-flex items-center justify-center gap-2">
                Dapatkan Penawaran
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href={WA_LINK} target="_blank" rel="noreferrer" className="w-full sm:w-auto bg-white border border-gray-200 text-brand px-8 py-4 rounded-full font-medium hover:border-brand hover:text-brand transition-all inline-flex items-center justify-center gap-2">
                <MessageCircle className="w-4 h-4 text-green" />
                Konsultasi WhatsApp
              </a>
            </motion.div>
            <motion.div variants={fadeIn} className="mt-10 flex items-center justify-center lg:justify-start gap-6 text-sm text-gray-500 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold" />
                <span><strong className="text-brand">1000+</strong> Order Selesai</span>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold" />
                <span>Pengerjaan Tepat Waktu</span>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="lg:col-span-6 mt-16 lg:mt-0 relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] lg:aspect-auto lg:h-[600px] bg-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1558024920-b41e1887dc32?auto=format&fit=crop&q=80&w=1200" 
                alt="Produksi Konveksi" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              
              {/* Floating Stat Card */}
              <div className="absolute bottom-6 left-6 right-6 md:right-auto md:w-64 bg-white/90 backdrop-blur-md p-5 rounded-2xl border border-white/20 shadow-2xl">
                <div className="flex items-center gap-4 mb-2">
                  <div className="flex -space-x-3">
                    <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=100&q=80" className="w-10 h-10 rounded-full border-2 border-white object-cover" alt="Client"/>
                    <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80" className="w-10 h-10 rounded-full border-2 border-white object-cover" alt="Client"/>
                    <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&q=80" className="w-10 h-10 rounded-full border-2 border-white object-cover" alt="Client"/>
                  </div>
                  <div className="flex items-center text-gold">
                    <Star className="w-4 h-4 fill-current"/>
                    <span className="font-bold ml-1 text-sm text-brand">4.9/5</span>
                  </div>
                </div>
                <p className="text-xs font-medium text-gray-600">Dipercaya oleh <strong className="text-brand">500+</strong> klien bisnis & organisasi</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TrustSection() {
  return (
    <section className="py-12 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-gray-400 mb-8">Klien & Mitra Yang Percaya Pada Kami</p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <span className="font-serif text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-500 to-gray-800">UGO</span>
          <span className="font-sans text-xl font-black tracking-tighter">PRAMUKA Nusantara</span>
          <span className="font-serif text-2xl italic">Volcano</span>
          <span className="font-sans text-2xl tracking-widest font-light">TECH<b className="font-black">CORP</b></span>
          <span className="font-serif text-xl font-bold">ALZAYTUN</span>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-gray-100">
          {[
            { number: "500+", label: "Klien Institusi" },
            { number: "10K+", label: "Pcs Diproduksi" },
            { number: "95%", label: "Repeat Order" },
            { number: "10+", label: "Tahun Pengalaman" },
          ].map((stat, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              key={i} 
              className="text-center"
            >
              <div className="font-serif text-4xl md:text-5xl text-brand font-medium mb-2">{stat.number}</div>
              <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const services = [
  { title: "Seragam Kantor & BUMN", desc: "Kemeja bordir, PDH/PDL dari bahan premium seperti American Drill & Taipan untuk tampilan profesional.", img: "https://images.unsplash.com/photo-1618354691438-25bc04584c23?auto=format&fit=crop&q=80&w=800" },
  { title: "Seragam Sekolah / Universitas", desc: "Almamater, wearpack, dan setelan seragam dengan ketahanan tinggi dan nyaman dipakai seharian.", img: "https://images.unsplash.com/photo-1595225439771-4ad850e0eb7e?auto=format&fit=crop&q=80&w=800" },
  { title: "Jersey Olahraga & E-Sports", desc: "Pembuatan jersey dry-fit custom dengan metode sublimasi full-print untuk komunitas dan tim profesional.", img: "https://images.unsplash.com/photo-1580052614059-4f76269661e7?auto=format&fit=crop&q=80&w=800" },
  { title: "Hoodie, Jaket & Sweater", desc: "Jaket varsity, hoodie fleece, dan parka anti-angin untuk merchandise komunitas, kampus, atau event.", img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800" },
  { title: "Kaos Sablon & Polo Shirt", desc: "Produksi kaos katun combed 24s/30s dengan sablon plastisol atau DTF untuk brand dan gathering.", img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=800" },
  { title: "Private Label Clothing", desc: "Jasa maklon brand clothing lokal mulai dari pola, potong, jahit, QC, hingga finishing dan packaging.", img: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=800" }
];

function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-brand text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-gold mb-4">Layanan Produksi</h2>
          <h3 className="font-serif text-4xl lg:text-5xl font-medium mb-6">Pesan Sesuai Kebutuhan Anda</h3>
          <p className="text-gray-400 text-lg">Dari seragam perkantoran elit hingga brand streetwear, kami memproduksi pakaian dengan kualitas kontrol yang ketat.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group relative overflow-hidden rounded-2xl bg-gray-900 border border-gray-800"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img src={svc.img} alt={svc.title} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"/>
              </div>
              <div className="p-8">
                <h4 className="text-xl font-medium mb-3 group-hover:text-gold transition-colors">{svc.title}</h4>
                <p className="text-sm text-gray-400 mb-6 line-clamp-3">{svc.desc}</p>
                <a href={WA_LINK} target="_blank" rel="noreferrer" className="inline-flex items-center text-sm font-medium uppercase tracking-wider text-white hover:text-gold transition-colors">
                  Pesan Sekarang <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const reasons = [
    { title: "Bahan Kualitas Premium", text: "Kurasi material terbaik (Drill, Katun, Fleece, dll) menyesuaikan budget Anda.", icon: ShieldCheck },
    { title: "Jahitan Super Rapi", text: "Dikerjakan oleh penjahit senior dengan standar Quality Control yang ketat.", icon: CheckCircle2 },
    { title: "Pengerjaan Tepat Waktu", text: "Kapasitas produksi besar menjamin deadline acara Anda aman.", icon: Clock },
    { title: "Desain Custom Gratis", text: "Belum punya desain? Tim kami siap membuatkan mock-up 3D gratis untuk Anda.", icon: Star },
    { title: "Harga Grosir Kompetitif", text: "Semakin banyak kuantitas, semakin murah harga yang Anda dapatkan.", icon: ArrowUpRight },
    { title: "Kirim Seluruh Indonesia", text: "Bekerjasama dengan kargo murah & aman untuk pengiriman luar pulau.", icon: Truck },
  ];

  return (
    <section id="about" className="py-24 bg-fdfdfc overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-gold mb-4">Mengapa Berkah Konveksi?</h2>
            <h3 className="font-serif text-4xl lg:text-5xl text-brand font-semibold leading-tight mb-6">Investasi Pakaian Jangka Panjang.</h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Seragam dan merchandise merepresentasikan identitas Anda. Jangan kompromi dengan kualitas abal-abal yang cepat rusak. Kami memberikan ketenangan dengan garansi revisi.
            </p>
            <div className="hidden lg:block relative p-8 bg-green text-white rounded-3xl mt-12">
              <Star className="w-8 h-8 text-gold mb-4"/>
              <p className="italic font-serif text-xl leading-relaxed mb-4">"Hasil jahitannya presisi, bordir logonya sangat rapi. Seragam kantor kami dipakai setiap hari dan masih awet setelah setahun."</p>
              <div>
                <p className="font-medium text-sm">Bpk. Rizky</p>
                <p className="text-gray-400 text-xs text-brand">HR Manager TechCorp</p>
              </div>
            </div>
          </div>
          
          <div className="lg:w-2/3">
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-12">
              {reasons.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="relative pl-12"
                >
                  <div className="absolute left-0 top-0 w-8 h-8 flex items-center justify-center rounded-full bg-gold/10 text-gold">
                    <item.icon className="w-4 h-4"/>
                  </div>
                  <h4 className="text-xl font-medium text-brand mb-2">{item.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-gray-50 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-gold mb-4">Hasil Produksi</h2>
            <h3 className="font-serif text-4xl lg:text-5xl text-brand font-semibold">Portofolio Kami</h3>
          </div>
          <a href={WA_LINK} target="_blank" rel="noreferrer" className="inline-flex items-center font-medium text-brand hover:text-gold uppercase tracking-wider text-sm">
            Lihat Lebih Banyak <ArrowRight className="w-4 h-4 ml-2"/>
          </a>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 pb-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once:true }} className="col-span-2 md:col-span-2 row-span-2 relative group rounded-2xl overflow-hidden aspect-square">
            <img src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=1200" alt="Produksi Kemeja" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
              <span className="text-gold text-xs uppercase tracking-widest font-bold mb-2">Seragam Korporat</span>
              <h4 className="text-white text-2xl font-serif">Kemeja Drill Premium</h4>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once:true }} transition={{ delay: 0.1 }} className="relative group rounded-2xl overflow-hidden aspect-square">
            <img src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600" alt="Hoodie Custom" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
              <h4 className="text-white text-lg font-medium">Hoodie Komunitas</h4>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once:true }} transition={{ delay: 0.2 }} className="relative group rounded-2xl overflow-hidden aspect-square">
            <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=600" alt="Kaos Polos" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
              <h4 className="text-white text-lg font-medium">T-Shirt Brand</h4>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once:true }} transition={{ delay: 0.3 }} className="col-span-2 relative group rounded-2xl overflow-hidden aspect-[2/1] md:aspect-auto h-full">
            <img src="https://images.unsplash.com/photo-1580052614059-4f76269661e7?auto=format&fit=crop&q=80&w=1200" alt="Jersey" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6 md:p-8">
              <span className="text-gold text-xs uppercase tracking-widest font-bold mb-2">Sublimasi Fullprint</span>
              <h4 className="text-white text-2xl font-serif">Pakaian Olahraga</h4>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { num: "01", title: "Konsultasi", desc: "Hubungi WhatsApp kami untuk diskusi desain, bahan, jumlah, dan budget." },
    { num: "02", title: "Estimasi & Approval", desc: "Kami buatkan mock-up desain, sampling, dan penawaran harga (Quote)." },
    { num: "03", title: "Produksi Massal", desc: "Proses potong, bordir/sablon, dan jahit dengan update progres berkala." },
    { num: "04", title: "Quality Control & Kirim", desc: "Pengecekan akhir, packing rapi, dan pengiriman ke alamat Anda." },
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-gold mb-4">Proses Pemesanan</h2>
          <h3 className="font-serif text-4xl text-brand font-semibold">Alur Kerja Sederhana</h3>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative group">
              {i !== steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-1/2 w-full h-px bg-gray-200" />
              )}
              <div className="relative z-10 w-16 h-16 rounded-2xl bg-fdfdfc border border-gray-200 flex items-center justify-center font-serif text-2xl font-bold mb-6 text-brand group-hover:bg-brand group-hover:text-gold transition-colors">
                {step.num}
              </div>
              <h4 className="text-xl font-medium mb-3">{step.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LeadForm() {
  const [status, setStatus] = useState<'idle'|'submitting'|'success'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate network request
    setTimeout(() => {
      setStatus('success');
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-green relative overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute top-0 right-0 -mr-48 -mt-48 w-96 h-96 rounded-full bg-white/5 opacity-50 blur-3xl pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-gold font-medium uppercase tracking-widest text-sm mb-4">Minta Penawaran Harga</h2>
            <h3 className="text-4xl lg:text-5xl font-serif text-white mb-6">Dapatkan Harga Khusus Untuk Pemesanan Partai Besar.</h3>
            <p className="text-green-50/70 text-lg mb-8 leading-relaxed">
              Promo bulan ini: <strong>Gratis biaya desain & sampling</strong> untuk pesanan di atas 100 pcs. Konsultasikan kebutuhan perusahaan atau komunitas Anda sekarang.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 text-gold">
                  <MapPin className="w-5 h-5"/>
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Workshop Berkah Konveksi</h4>
                  <p className="text-green-50/70 text-sm">Jl. Industri Raya No.45, Bandung, Jawa Barat</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 text-gold">
                  <Clock className="w-5 h-5"/>
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Jam Operasional</h4>
                  <p className="text-green-50/70 text-sm">Senin - Sabtu: 08.00 - 17.00 WIB</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-2xl relative">
            {status === 'success' ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
                <div className="w-20 h-20 bg-green/10 text-green rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-brand mb-4">Pesan Terkirim!</h3>
                <p className="text-gray-600 mb-8">Tim kami akan segera menghubungi Anda membalas Inquiry ini melalui WhatsApp yang Anda berikan.</p>
                <button onClick={() => setStatus('idle')} className="w-full py-4 rounded-xl bg-gray-100 font-medium hover:bg-gray-200">
                  Kirim Pesan Lain
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-2xl font-serif font-bold text-brand mb-6 border-b border-gray-100 pb-4">Form Inquiry</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2">Nama Lengkap</label>
                    <input required type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors" placeholder="Budi Santoso"/>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2">No. WhatsApp</label>
                    <input required type="tel" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors" placeholder="0812xxxxxx"/>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2">Nama Instansi / Perusahaan</label>
                  <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors" placeholder="PT. Jaya Abadi (Opsional)"/>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2">Jenis Pakaian</label>
                    <select required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors appearance-none">
                      <option value="">Pilih Jenis</option>
                      <option value="seragam">Seragam Kerja / PDL</option>
                      <option value="kaos">Kaos Polo / Sablon</option>
                      <option value="jaket">Jaket / Hoodie</option>
                      <option value="jersey">Jersey Olahraga</option>
                      <option value="lainnya">Lainnya</option>
                    </select>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2">Estimasi Jumlah</label>
                    <select required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors appearance-none">
                      <option value="">Kuantitas</option>
                      <option value="24-50">24 - 50 Pcs</option>
                      <option value="50-100">51 - 100 Pcs</option>
                      <option value="100-500">101 - 500 Pcs</option>
                      <option value="500+">&gt; 500 Pcs</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2">
                  <button type="submit" disabled={status === 'submitting'} className="w-full bg-brand text-white py-4 rounded-xl font-medium hover:bg-black transition-colors flex justify-center items-center gap-2">
                    {status === 'submitting' ? 'Memproses...' : 'Dapatkan Penawaran Harga Sekarang'}
                    {status !== 'submitting' && <ArrowRight className="w-4 h-4"/>}
                  </button>
                  <p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3 h-3"/> Garansi kerahasiaan data Anda
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    { q: "Berapa minimum order (MOQ) di Berkah Konveksi?", a: "Minimum order untuk kemeja/seragam adalah 24 pcs (2 lusin). Untuk kaos sablon minimum 36 pcs. Order dengan kuantitas lebih besar (di atas 100 pcs) akan mendapatkan harga grosir yang lebih murah." },
    { q: "Berapa lama waktu pengerjaan / produksi?", a: "Waktu standar pengerjaan adalah 14 hari kerja setelah fix desain dan DP. Namun bisa disesuaikan jika Anda memiliki deadline acara lebih cepat (dengan biaya express)." },
    { q: "Apakah bisa request sample sebelum produksi massal?", a: "Bisa. Kami memfasilitasi pembuatan sample untuk pemesanan di atas 100 pcs. Jika deal, biaya sample masuk ke pemotongan total harga." },
    { q: "Saya belum punya desain, apakah bisa dibantu?", a: "Tentu! Tim desainer kami siap membuatkan preview desain mockup (2D/3D) secara gratis setelah adanya komitmen (DP)." },
    { q: "Pengiriman barang bagaimana?", a: "Kami menggunakan jasa ekspedisi kargo darat/udara/laut termurah untuk dikirim ke seluruh Indonesia. Biaya ditanggung klien atau sesuai kesepakatan (gratis ongkir untuk area dan qty tertentu)." }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white border-b border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-gold mb-4">FAQ</h2>
          <h3 className="font-serif text-4xl text-brand font-semibold">Pertanyaan Umum</h3>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-2xl overflow-hidden">
              <button 
                className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-medium text-lg text-brand pr-4">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-24 bg-fdfdfc text-center">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-brand mb-6">Siap Produksi Pakaian Berkualitas Untuk Bisnis Atau Komunitas Anda?</h2>
        <p className="text-gray-500 mb-10 text-lg">Jangan ragu menghubungi admin kami untuk sekadar bertanya harga atau bahan.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href={WA_LINK} target="_blank" rel="noreferrer" className="w-full sm:w-auto bg-[#25D366] text-white px-8 py-4 rounded-full font-medium hover:bg-[#128C7E] transition-all inline-flex items-center justify-center gap-2">
            <MessageCircle className="w-5 h-5" />
            WhatsApp Now
          </a>
          <a href="#contact" className="w-full sm:w-auto bg-brand text-white px-8 py-4 rounded-full font-medium hover:bg-black transition-all inline-flex items-center justify-center gap-2">
            Request Quote
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-brand text-gray-400 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 pb-8 border-b border-gray-800">
          <div className="col-span-1 md:col-span-2">
            <span className="font-serif font-bold text-2xl tracking-tighter text-white block mb-4">
              BERKAH<span className="text-gold">.</span>
            </span>
            <p className="text-sm leading-relaxed max-w-sm mb-6">
              Pabrik garmen dan konveksi terpercaya untuk kebutuhan seragam korporat, kampus, komunitas, dan clothing merchandise.
            </p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">Navigasi</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#services" className="hover:text-gold transition-colors">Layanan</a></li>
              <li><a href="#portfolio" className="hover:text-gold transition-colors">Portofolio</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">Tentang Kami</a></li>
              <li><a href="#contact" className="hover:text-gold transition-colors">Kontak</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-gold transition-colors">Syarat & Ketentuan</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Kebijakan Privasi</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} Berkah Konveksi. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Dibuat untuk profesional bisnis.</p>
        </div>
      </div>
    </footer>
  );
}

function StickyWA() {
  return (
    <a 
      href={WA_LINK} 
      target="_blank" 
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 hover:shadow-green-500/30 transition-all flex items-center justify-center group"
    >
      <MessageCircle className="w-7 h-7" />
      <span className="absolute right-full mr-4 bg-white text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
        Chat Admin
      </span>
    </a>
  )
}


export default function App() {
  return (
    <div className="min-h-screen bg-fdfdfc selection:bg-gold selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <TrustSection />
        <ServicesSection />
        <WhyChooseUs />
        <Portfolio />
        <HowItWorks />
        <LeadForm />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyWA />
    </div>
  );
}
