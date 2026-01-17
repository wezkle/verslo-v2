
import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  BarChart3, 
  Zap, 
  Layers, 
  Menu, 
  X,
  Plus,
  Filter,
  Download,
  Layout,
  ChevronUp,
  PieChart,
  Settings,
  ArrowUpRight,
  RefreshCw,
  TrendingUp,
  Cpu,
  Search,
  Database,
  Code,
  ShieldCheck,
  MousePointer2,
  ChevronDown,
  MessageSquare,
  Lock,
  Globe,
  TrendingDown,
  Target,
  Activity,
  Maximize2,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Global Components ---

const Logo = ({ className = "h-10 md:h-16", variant = "white" }: { className?: string, variant?: "white" | "dark" }) => (
  <img 
    src="https://storage.googleapis.com/ai-studio-bucket-690565007161-us-west1/logo-branca.png" 
    alt="VERSLO" 
    className={`object-contain ${className} ${variant === "dark" ? "invert brightness-0" : ""}`}
  />
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Logo className="h-8 md:h-10" />
        
        <div className="hidden lg:flex items-center gap-10 text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">
          <a href="#resultados" className="hover:text-white transition-colors">Resultados</a>
          <a href="#servicos" className="hover:text-white transition-colors">Ecosistema</a>
          <a href="#processo" className="hover:text-white transition-colors">Metodologia</a>
          <a href="#integracoes" className="hover:text-white transition-colors">Integrações</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
        </div>

        <div className="flex items-center gap-4">
          <a href="#contato" className="brand-gradient text-white px-6 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-widest hover:brightness-110 transition-all active:scale-95 shadow-[0_10px_20px_-5px_rgba(43,0,200,0.4)]">
            Consultoria
          </a>
          <button className="lg:hidden p-2 text-white" onClick={() => setMobileMenu(true)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenu && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-black z-[110] p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-16">
              <Logo className="h-10" />
              <button onClick={() => setMobileMenu(false)} className="p-3 bg-white/5 rounded-full border border-white/10"><X className="w-6 h-6 text-white" /></button>
            </div>
            <div className="flex flex-col gap-8 text-3xl font-bold uppercase tracking-tighter">
              <a href="#resultados" onClick={() => setMobileMenu(false)}>Resultados</a>
              <a href="#servicos" onClick={() => setMobileMenu(false)}>Serviços</a>
              <a href="#processo" onClick={() => setMobileMenu(false)}>Processo</a>
              <a href="#integracoes" onClick={() => setMobileMenu(false)}>Integrações</a>
              <a href="#contato" onClick={() => setMobileMenu(false)} className="text-[#2B00C8]">Agendar Agora</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- Dashboard Component ---
const MetaDashboard = () => {
  const [activeTab, setActiveTab] = useState("CAMPANHAS");
  const campaigns = [
    { 
      name: "01_AW_BR_TOFU_PURCHASE_V1", 
      active: true, 
      budget: "R$ 450,00", 
      results: 142, 
      costPerResult: "R$ 3,12", 
      roas: "6.4x",
      roasColor: "text-green-500"
    },
    { 
      name: "02_RE_BR_MOFU_VIDEO_VIEW", 
      active: true, 
      budget: "R$ 150,00", 
      results: 2100, 
      costPerResult: "R$ 0,07", 
      roas: "--",
      roasColor: "text-[#8E40D2]"
    },
    { 
      name: "03_RTG_BR_BOFU_DPA_CATAL...", 
      active: true, 
      budget: "R$ 300,00", 
      results: 89, 
      costPerResult: "R$ 12,45", 
      roas: "8.1x",
      roasColor: "text-green-500"
    },
    { 
      name: "04_LL_BR_TOFU_LOOKALIKE_3%", 
      active: false, 
      budget: "R$ 200,00", 
      results: 45, 
      costPerResult: "R$ 8,20", 
      roas: "3.2x",
      roasColor: "text-[#8E40D2]"
    },
  ];

  const maxResults = Math.max(...campaigns.map(c => c.results));

  return (
    <div className="w-full text-left font-medium bg-[#0a0a0a] rounded-lg">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
        <h2 className="text-white font-bold text-sm uppercase tracking-wider">CONTA DE ANÚNCIOS #8824-001</h2>
        <div className="flex items-center gap-3">
          <button className="w-8 h-8 rounded-lg bg-[#2B00C8] flex items-center justify-center hover:bg-[#2B00C8]/80 transition-colors">
            <Plus className="w-4 h-4 text-white" />
          </button>
          <button className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
            <Filter className="w-4 h-4 text-white/60" />
          </button>
          <button className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
            <Download className="w-4 h-4 text-white/60" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-8 mb-6 border-b border-white/10">
        {["CAMPANHAS", "CONJUNTOS DE ANÚNCIOS", "ANÚNCIOS"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 text-xs font-bold uppercase tracking-wider transition-colors ${
              activeTab === tab
                ? "text-white border-b-2 border-[#2B00C8]"
                : "text-white/40 hover:text-white/60"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-12 gap-4 px-4 py-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-white/50">
        <div className="col-span-1">ATIVAS</div>
        <div className="col-span-3">NOME DA CAMPANHA</div>
        <div className="col-span-2">ORÇAMENTO</div>
        <div className="col-span-2">RESULTADOS</div>
        <div className="col-span-2">CUSTO/RESULTADO</div>
        <div className="col-span-2 text-right">ROAS</div>
      </div>

      {/* Campaigns List */}
      <div className="space-y-1">
        {campaigns.map((camp, i) => {
          const progressPercentage = (camp.results / maxResults) * 100;
          return (
            <div key={i} className="grid grid-cols-12 gap-4 px-4 py-3 hover:bg-white/5 transition-all rounded-lg items-center group">
              {/* Toggle Switch */}
              <div className="col-span-1 flex items-center">
                <div className={`relative w-10 h-6 rounded-full transition-colors ${camp.active ? 'bg-gradient-to-r from-[#2B00C8] to-[#8E40D2]' : 'bg-white/20'}`}>
                  <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${camp.active ? 'translate-x-4' : ''}`} />
                </div>
              </div>
              
              {/* Campaign Name */}
              <div className="col-span-3 flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${camp.active ? 'bg-[#2B00C8]' : 'bg-white/30'}`} />
                <span className="text-white text-xs font-medium truncate">{camp.name}</span>
              </div>
              
              {/* Budget */}
              <div className="col-span-2 text-white/70 text-xs font-medium">
                DIÁRIO {camp.budget}
              </div>
              
              {/* Results with Progress Bar */}
              <div className="col-span-2">
                <div className="relative w-full h-2 bg-white/10 rounded-full overflow-hidden mb-1">
                  <div 
                    className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#2B00C8] to-[#8E40D2] rounded-full transition-all"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
                <span className="text-white text-xs font-medium">
                  {camp.results >= 1000 ? `${(camp.results / 1000).toFixed(1)}k` : camp.results}
                </span>
              </div>
              
              {/* Cost per Result */}
              <div className="col-span-2 text-white/70 text-xs font-medium">
                {camp.costPerResult}
              </div>
              
              {/* ROAS */}
              <div className={`col-span-2 text-right text-xs font-bold ${camp.roasColor}`}>
                {camp.roas}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const BrandMarquee = () => {
  const getDirectLink = (id: string) => `https://lh3.googleusercontent.com/d/${id}`;
  const brands = [
    { name: 'TEEVA', id: '10hq0WRTC1mFKnbgiT-whAwF5oWCvVFKW' },
    { name: 'GREENTABLE', id: '1kV_r44tssxU2Tg1E86vqYABq-ubtu7j4' },
    { name: 'FREECO', id: '1LziB74SGYVNyfrQBYLcrv95Q8NA1dPGU' },
    { name: 'PUSH MATCHA', id: '1I9I3JRcbE0b-vBv2C79kKbV22jj81cVr' },
    { name: 'SELVS', id: '1TB3_yfd_kAPvmaGmtMXaIe6poKqAt7gz' },
    { name: 'SPOILER', id: '1zmNom-BhRpCnevjf0LzqLFQrBfKfamCt' },
    { name: 'AVEC', id: '1Sz1Mj12aNwvZ8duxnyVqQmR4rHS5DDDO' },
    { name: 'BALMO', id: '1ue33ktxqzEKJaY2V-Up5BnTnn_YuyP36' },
    { name: 'TURMATUBE', id: '1JzsENyTnJjWnzBeMMWIkQb-OqAtSn4tl' },
    { name: 'WHEYPUCCINO', id: '1pbR-e4ajhnve9mU8cO4pHLVaNJXiganr' },
    { name: 'EMPORIO VARANDA', id: '1fIItqXPiVF9uwRrdfNBq0wj-ncls0drb' },
    { name: 'A CONFITEIRA', id: '1UsK1-ucjQLwS76gja4JSKpj0wbBF3JdE' },
    { name: 'MINHA PUBLI', id: '1AqCknENhaplAhm9vxFdAfd7EZ9yxKPlJ' },
    { name: 'PBCAT', id: '1hR8Nvaq6U_XYmjss02Yv4aNLWKGv6J8G' },
    { name: 'ESPAÇO TÊNIS', id: '1H8ziJTVF1GHxBGuzMrVHu4SbDB09weuY' },
    { name: 'AVIDA WELLNESS', id: '1fFTzJmc-cMZfNxMhUfwQgJUQ29R3uCnN' }
  ];
  const doubledBrands = [...brands, ...brands, ...brands];
  return (
    <div className="w-full py-16 md:py-24 relative overflow-hidden bg-transparent">
      <div className="absolute inset-y-0 left-0 w-24 md:w-64 bg-gradient-to-r from-[#030303] to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 md:w-64 bg-gradient-to-l from-[#030303] to-transparent z-20 pointer-events-none" />
      <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ duration: 45, repeat: Infinity, ease: "linear" }} className="flex items-center gap-12 md:gap-24 whitespace-nowrap w-fit px-8">
        {doubledBrands.map((brand, i) => (
          <img key={i} src={getDirectLink(brand.id)} alt={brand.name} className="h-6 md:h-10 w-auto object-contain opacity-25 hover:opacity-100 transition-all filter grayscale hover:grayscale-0 brightness-125" />
        ))}
      </motion.div>
    </div>
  );
};

const Hero = () => (
  <section className="relative pt-32 md:pt-48 pb-0 px-6 min-h-screen flex flex-col items-center z-10 overflow-hidden">
    <div className="hero-glow"></div>
    <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10 w-full">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] text-[#2B00C8] mb-10 backdrop-blur-md">
        <span className="w-1.5 h-1.5 rounded-full bg-[#2B00C8] animate-pulse" />
        Engineering High Performance for Scale-ups
      </motion.div>
      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-[12vw] sm:text-7xl md:text-[9rem] font-bold leading-[0.9] mb-10 tracking-[0.08em] text-white uppercase">
        CRESCIMENTO <br className="hidden md:block" />
        <span className="text-white">PREVISÍVEL.</span>
      </motion.h1>
      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-lg md:text-2xl text-white/50 max-w-3xl mb-14 font-medium leading-tight">
        A Verslo estrutura sua operação através de dados brutos e engenharia de tráfego. Focamos no que importa: <span className="text-white">margem, LTV e escala sustentável.</span>
      </motion.p>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto">
        <a href="#contato" className="w-full sm:w-auto brand-gradient text-white px-10 md:px-14 py-5 md:py-6 rounded-full font-bold text-sm md:text-lg transition-all shadow-[0_20px_40px_-10px_rgba(43,0,200,0.3)] active:scale-95 group uppercase tracking-widest">
          Falar com um estrategista <ArrowUpRight className="inline-block ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </a>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, duration: 1 }} className="mt-20 md:mt-32 w-full max-w-5xl glass-card rounded-[2.5rem] p-6 md:p-12 animate-float overflow-hidden border border-white/10 shadow-3xl">
        <MetaDashboard />
      </motion.div>
      <BrandMarquee />
    </div>
  </section>
);

const SectionHeading = ({ badge, title, subtitle, light = false }: { badge: string, title: string, subtitle?: string, light?: boolean }) => (
  <div className="text-center mb-16 md:mb-24 px-6">
    <motion.span 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`inline-block text-[10px] font-bold uppercase tracking-[0.4em] mb-6 px-4 py-1.5 rounded-full border ${light ? 'text-gray-400 bg-gray-50 border-gray-200' : 'text-[#2B00C8] bg-[#2B00C8]/10 border-[#2B00C8]/20'}`}
    >
      {badge}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className={`text-4xl md:text-7xl font-bold tracking-[0.02em] mb-6 md:mb-8 leading-[1] uppercase ${light ? 'text-black' : 'text-white'}`}
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className={`text-base md:text-xl max-w-2xl mx-auto font-medium tracking-tight ${light ? 'text-gray-500' : 'text-white/40'}`}
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const SuccessCases = () => {
  const getDirectLink = (id: string) => `https://lh3.googleusercontent.com/d/${id}`;
  
  const cases = [
    { 
      id: 1, 
      img: getDirectLink("1bgh9L_OdmPcZvpO-_LPdLXP9EemqtmML"), 
      title: "Spoiler", 
      strategy: "Omnichannel Attribution",
      challenge: "Descompasso entre vendas offline e investimentos online.",
      solution: "Dashboards de BI integrados para visualização clara de ROAS omnichannel.",
      metrics: { primary: "-38% CAC", secondary: "Visão 360º" },
      desc: "Dominância de mercado através de atribuição correta e otimização de investimento.",
      progressMetrics: [
        { label: "Aumento em Ativação de Contas", value: "34%", percentage: 34 },
        { label: "Crescimento de Receita", value: "75%", percentage: 75 },
        { label: "Frente com maior lucro", value: "19%", percentage: 19 }
      ]
    },
    { 
      id: 2, 
      img: getDirectLink("1JVt82ONz4QGqoRzb6ipT7os_bSeF0QzT"), 
      title: "Teeva", 
      strategy: "Scaling & Data Engineering",
      challenge: "CPA instável e cegueira de atribuição pós-iOS14.",
      solution: "Estruturação de infraestrutura Server-Side e escala vertical de múltiplos 7 dígitos.",
      metrics: { primary: "8.4x ROAS", secondary: "Escala Vertical" },
      desc: "Transformamos o tráfego em uma unidade de lucro previsível com foco em margem líquida.",
      progressMetrics: [
        { label: "Aumento em Ativação de Contas", value: "29.4%", percentage: 29.4 },
        { label: "Crescimento de Receita", value: "67%", percentage: 67 },
        { label: "Frente com maior lucro", value: "14.7%", percentage: 14.7 }
      ]
    },
    { 
      id: 3, 
      img: getDirectLink("1__JI46WfueDZQtPiSIwdJbXdmd_n61nN"), 
      title: "Push Matcha", 
      strategy: "DTC Retention Engine",
      challenge: "Baixo LTV e dependência de tráfego de primeira compra.",
      solution: "Engenharia de retenção e criativos focados em psicologia de consumo e recompra.",
      metrics: { primary: "+215% LTV", secondary: "3.4x Recompra" },
      desc: "Escala sustentável através da maximização do valor de cada cliente adquirido.",
      progressMetrics: [
        { label: "Aumento em Ativação de Contas", value: "45%", percentage: 45 },
        { label: "Crescimento de Receita", value: "82%", percentage: 82 },
        { label: "Frente com maior lucro", value: "22%", percentage: 22 }
      ]
    },
    { 
      id: 4, 
      img: getDirectLink("1v4A0SZ4r_SvDJd6H0130kvN5OSbKnwZc"), 
      title: "GreenTable", 
      strategy: "Industrial Growth Engine",
      challenge: "Dificuldade em romper a barreira dos R$ 500k/mês.",
      solution: "Full stack growth: tráfego, CRO e CRM integrados em uma única estratégia de dados.",
      metrics: { primary: "12x ROI", secondary: "Múltiplos 7 Dígitos" },
      desc: "Estruturação de processos industriais para escala ilimitada e previsível.",
      progressMetrics: [
        { label: "Aumento em Ativação de Contas", value: "38%", percentage: 38 },
        { label: "Crescimento de Receita", value: "91%", percentage: 91 },
        { label: "Frente com maior lucro", value: "28%", percentage: 28 }
      ]
    },
  ];

  return (
    <section id="resultados" className="py-24 md:py-40 relative z-10 bg-[#030303] overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-white/20" />
        <div className="absolute top-0 left-2/4 w-[1px] h-full bg-white/20" />
        <div className="absolute top-0 left-3/4 w-[1px] h-full bg-white/20" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          badge="Case Studies" 
          title="Escala Técnica Real" 
          subtitle="Resultados gerados através da união entre engenharia de tráfego, dados e psicologia de consumo." 
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mt-16">
          {cases.map((c, i) => (
            <motion.div 
              key={c.id} 
              initial={{ opacity: 0, y: 40 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ delay: i * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }} 
              className="group relative flex flex-col rounded-[3.5rem] border border-white/5 bg-[#080808] hover:border-[#2B00C8]/40 transition-all duration-700 shadow-3xl overflow-hidden"
            >
              {/* Media Section */}
              <div className="aspect-[16/10] overflow-hidden relative border-b border-white/5">
                <img 
                  src={c.img} 
                  alt={c.title} 
                  className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-80" />
                
                {/* Floating Tags */}
                <div className="absolute top-8 left-8 flex flex-col gap-2">
                  <div className="px-5 py-2.5 rounded-full bg-black/40 backdrop-blur-3xl border border-white/10 text-[9px] font-bold text-white uppercase tracking-[0.25em]">
                    {c.strategy}
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20 w-fit">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[9px] font-black text-green-500 uppercase tracking-widest">Live Result</span>
                  </div>
                </div>

                <div className="absolute top-8 right-8">
                  <div className="w-16 h-16 rounded-full border border-white/5 bg-black/20 backdrop-blur-md flex items-center justify-center group-hover:bg-[#2B00C8] group-hover:border-transparent group-hover:scale-110 transition-all duration-500">
                    <Maximize2 className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-10 md:p-14 flex flex-col flex-grow relative">
                <div className="mb-10">
                  <h3 className="text-4xl md:text-5xl font-bold uppercase tracking-[0.01em] text-white mb-4 leading-none">{c.title}</h3>
                  <p className="text-white/40 text-lg md:text-xl font-medium leading-snug">{c.desc}</p>
                </div>

                {/* KPI Metrics with Progress Bars */}
                <div className="mt-auto space-y-6 border-t border-white/5 pt-10">
                  {c.progressMetrics?.map((metric: any, idx: number) => (
                    <div key={idx} className="flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span className="text-white text-sm font-medium">{metric.label}</span>
                        <span className="text-white text-sm font-medium">{metric.value}</span>
                      </div>
                      <div className="relative w-full h-2 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#2B00C8] to-[#8E40D2] rounded-full transition-all duration-700"
                          style={{ width: `${metric.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { num: "01", icon: <Cpu />, title: "Paid Media Engineering", desc: "Gestão técnica focada em machine learning e modelos de atribuição avançados para escala agressiva." },
    { num: "02", icon: <BarChart3 />, title: "BI & Data Intelligence", desc: "Visualização em tempo real de margens brutas, líquidas e LTV. Integração total de dados." },
    { num: "03", icon: <Layers />, title: "Ads Creative Lab", desc: "Produção de criativos baseados em psicologia de consumo e retenção visual para reduzir seu CPA." },
    { num: "04", icon: <RefreshCw />, title: "CRM & Retention", desc: "Automações inteligentes para aumentar o LTV. Fazemos seu cliente atual comprar mais vezes." },
    { num: "05", icon: <TrendingUp />, title: "Growth Consulting", desc: "Consultoria estratégica para estruturação de times e processos de escala previsível." },
    { num: "06", icon: <Settings />, title: "Tech & Tracking", desc: "Implementação de GTM Server-Side, CAPI e rastreamento avançado de última geração." }
  ];
  return (
    <section id="servicos" className="py-24 md:py-40 bg-black relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading badge="Growth Ecosystem" title="Nossas verticais de alta performance" subtitle="Soluções ponta a ponta para escala de faturamento." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div key={i} whileHover={{ y: -10 }} className="group p-10 md:p-14 rounded-[3rem] bg-[#080808] border border-white/5 transition-all duration-500 hover:border-white/20">
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white mb-10 group-hover:bg-[#2B00C8]/10 transition-colors">{s.icon}</div>
              <h3 className="text-2xl md:text-3xl font-bold mb-6 uppercase tracking-[0.01em] text-white leading-none">{s.title}</h3>
              <p className="text-white/40 text-base md:text-lg leading-snug font-medium mb-12">{s.desc}</p>
              <span className="text-5xl font-bold text-white/[0.02] select-none">{s.num}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const IntegrationBar = () => {
  const tools = [
    { name: "Shopify", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/shopify.svg" },
    { name: "Meta Ads", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/meta.svg" },
    { name: "Google Ads", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/googleads.svg" },
    { name: "TikTok Ads", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/tiktok.svg" },
    { name: "Klaviyo", logo: "https://athoscommerce.com/wp-content/uploads/2022/01/Klaviyo-logo-1-e1658878360229-640x353.png" },
    { name: "GTM", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/googletagmanager.svg" },
    { name: "PostHog", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/posthog.svg" },
    { name: "Hubspot", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/hubspot.svg" }
  ];
  return (
    <section id="integracoes" className="py-24 bg-white relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
        <span className="text-[10px] font-bold text-black/20 uppercase tracking-[0.5em] mb-12">Full Stack Integration</span>
        <div className="grid grid-cols-4 gap-12 md:gap-16 w-full max-w-4xl">
           {tools.map(tool => (
             <div key={tool.name} className="flex flex-col items-center gap-4">
               <img 
                 src={tool.logo} 
                 alt={tool.name} 
                 className="h-10 md:h-16 w-auto object-contain"
                 onError={(e) => {
                   e.currentTarget.style.display = 'none';
                 }}
               />
               <span className="text-black/40 text-xs md:text-sm font-medium uppercase tracking-wider text-center">{tool.name}</span>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};

const StatsSection = () => {
  const stats = [
    { val: "+156M", label: "Faturamento Trackeado" },
    { val: "130+", label: "Operações Escaladas" },
    { val: "+30M", label: "Ad Spend Sob Gestão" },
    { val: "9.2x", label: "ROI Médio Consolidado" }
  ];

  return (
    <section className="relative z-10 overflow-hidden bg-black py-24 md:py-40">
      <div className="px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <div className="max-w-2xl">
            <h2 className="text-[10px] font-bold text-[#2B00C8] uppercase tracking-[0.5em] mb-8">Manifesto Verslo</h2>
            <p className="text-white text-3xl md:text-6xl font-medium leading-[1.1] mb-14 tracking-[0.01em]">
              Acreditamos que tráfego sem dados é apenas aposta. Transformamos orçamentos em <span className="text-[#8E40D2]">ativos financeiros previsíveis.</span>
            </p>
            <div className="flex flex-wrap gap-10 opacity-30">
               <div className="flex items-center gap-3"><Lock className="w-4 h-4" /><span className="text-[10px] font-bold uppercase tracking-widest">CAPI Enabled</span></div>
               <div className="flex items-center gap-3"><ShieldCheck className="w-4 h-4" /><span className="text-[10px] font-bold uppercase tracking-widest">Server Side</span></div>
               <div className="flex items-center gap-3"><Globe className="w-4 h-4" /><span className="text-[10px] font-bold uppercase tracking-widest">Global Scale</span></div>
            </div>
          </div>
          <div className="hidden lg:flex justify-end opacity-5">
             <Logo className="h-[400px]" />
          </div>
        </div>
        
        {/* STATS AREA REFINED */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-[3rem] md:rounded-[5rem] p-12 md:p-24 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.4)]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 lg:gap-24">
            {stats.map((stat, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 + 0.3, duration: 0.8 }}
                className="text-center lg:text-left relative"
              >
                <span className="text-4xl md:text-5xl xl:text-6xl font-black text-black tracking-[-0.06em] block leading-none mb-4 tabular-nums">
                  {stat.val}
                </span>
                <p className="text-gray-400 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.3em] leading-relaxed max-w-[200px] mx-auto lg:mx-0">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const DevelopmentSection = () => {
  const getDirectLink = (id: string) => `https://lh3.googleusercontent.com/d/${id}`;
  
  const cards = [
    { 
      title: "Performance E-com", 
      desc: "Lojas virtuais projetadas para elevar a conversão e maximizar o ticket-médio.", 
      image: getDirectLink("1zg50_4pYF6nTBhPfJnDrlVXZk2imlxRG"), 
      bgColor: "bg-[#2B00C8]",
      label: "DTC Architecture"
    },
    { 
      title: "Conversion Systems", 
      desc: "Landing Pages 100% focadas em vender um produto ou serviço específico.", 
      image: getDirectLink("1ywz2JuFMVBJrS0DT1u6vwMU6B3X0PkSQ"), 
      bgColor: "bg-[#8E40D2]",
      label: "UX Strategy"
    },
    { 
      title: "Growth Dashboards", 
      desc: "Sites institucionais robustos, modernos e que transmitem profissionalismo.", 
      image: getDirectLink("1-lUJ-k8DY_nRwBwxxbrvf1phsPju8KyM"), 
      bgColor: "bg-[#030303]",
      label: "Data Engineering"
    },
    { 
      title: "Creative Lab Assets", 
      desc: "Otimização contínua para alavancar resultados e maximizar performance.", 
      image: getDirectLink("1PflXf_dL52kj2kG0utHqdt6V9sSQZJiH"), 
      bgColor: "bg-[#111111]",
      label: "Visual Intelligence"
    }
  ];

  const partners = [
    { name: "Shopify Partner", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/shopify.svg" },
    { name: "Webflow", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/webflow.svg" },
    { name: "Nuvemshop", logo: "https://upload.wikimedia.org/wikipedia/commons/b/be/Nuvemshop-logo.png" },
    { name: "Elementor", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/elementor.svg" }
  ];

  return (
    <section className="bg-white py-24 md:py-40 px-6 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-20">
          <div className="flex-1">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black text-black tracking-tight mb-6 uppercase leading-[0.9]"
            >
              Desenvolvimento
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-xl md:text-2xl text-gray-600 font-medium leading-relaxed max-w-2xl"
            >
              Sites estrategicamente feitos para transformar visitantes em compradores
            </motion.p>
          </div>
          
          {/* Partner Logos */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="grid grid-cols-2 gap-4 lg:gap-6"
          >
            {partners.map((partner, i) => (
              <div key={i} className="flex items-center gap-3 opacity-40 hover:opacity-100 transition-opacity duration-300">
                <img 
                  src={partner.logo} 
                  alt={partner.name} 
                  className={`w-auto object-contain grayscale hover:grayscale-0 transition-all ${partner.name === "Nuvemshop" ? "h-8 max-w-[140px]" : "h-6"}`}
                />
                {partner.name !== "Nuvemshop" && (
                  <span className="text-xs font-bold text-black uppercase tracking-wider hidden sm:block">{partner.name}</span>
                )}
              </div>
            ))}
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-40">
          {cards.map((card, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer"
            >
              <div className={`relative aspect-[4/5] rounded-[4rem] ${card.bgColor} p-4 mb-10 transition-all duration-700 group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.2)] overflow-hidden`}>
                {/* Floating Tag */}
                <div className="absolute top-8 left-8 z-20">
                  <div className="px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-3xl border border-white/20 text-[9px] font-bold text-white uppercase tracking-[0.2em] shadow-xl">
                    {card.label}
                  </div>
                </div>

                {/* Inner Image Container */}
                <div className="w-full h-full bg-white rounded-[3rem] overflow-hidden border border-black/[0.03] shadow-inner relative">
                  <motion.img 
                    whileHover={{ scale: 1.08, rotate: -1 }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    src={card.image} 
                    alt={card.title} 
                    className="w-full h-full object-cover" 
                  />
                  {/* Glass Gradient on Top */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none" />
                </div>

                {/* Corner Decoration */}
                <div className="absolute bottom-10 right-10 w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  <Maximize2 className="w-4 h-4 text-white" />
                </div>
              </div>

              <div className="px-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#2B00C8] group-hover:scale-[3] transition-transform duration-500" />
                  <h3 className="text-2xl font-bold text-black uppercase tracking-[0.01em] leading-none">
                    {card.title}
                  </h3>
                </div>
                <p className="text-gray-400 text-base md:text-lg font-medium leading-snug group-hover:text-gray-600 transition-colors">
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MethodologySection = () => {
  const steps = [
    { icon: <Search />, title: "Audit & Data Mining", desc: "Analisamos cada centavo gasto historicamente para identificar gargalos e oportunidades de escala imediata." },
    { icon: <Database />, title: "Infrastructure Build", desc: "Configuramos rastreamento Server-Side e Dashboards de BI para termos visão 100% clara de lucro." },
    { icon: <Zap />, title: "Scaling & Growth", desc: "Ativamos nossa engenharia de tráfego e criativos para escalar o faturamento mantendo a eficiência." }
  ];
  return (
    <section id="processo" className="py-24 md:py-40 relative z-10 px-6 bg-[#030303]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading badge="Methodology" title="Verslo Performance Engine" subtitle="Um processo de 3 etapas desenhado para escala vertical agressiva." />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.2 }} className="relative p-12 rounded-[3.5rem] bg-white/[0.02] border border-white/5 overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 text-white/5 text-8xl font-bold group-hover:text-white/10 transition-colors">0{i+1}</div>
              <div className="text-[#2B00C8] mb-10 group-hover:scale-110 transition-transform origin-left">{step.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-6 uppercase tracking-[0.01em]">{step.title}</h3>
              <p className="text-white/40 text-lg leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = [
    { q: "Para quem é a consultoria da Verslo?", a: "Focamos em marcas DTC, E-commerces e Negócios Digitais que já faturam acima de R$ 100k/mês e buscam escala com previsibilidade." },
    { q: "Qual a diferença entre a Verslo e uma agência comum?", a: "Nós somos uma consultoria de engenharia de performance. Não focamos em 'gerenciamento de anúncios', mas em infraestrutura de dados e crescimento baseado em P&L." },
    { q: "Vocês cuidam da parte de criativos?", a: "Sim, temos um laboratório interno de criativos focado em conversão e retenção visual para anúncios pagos." },
    { q: "Como funciona o acompanhamento de dados?", a: "Entregamos dashboards proprietários de BI em tempo real, integrando todas as suas fontes de dados para visão de lucro líquido." }
  ];
  return (
    <section id="faq" className="py-24 md:py-40 bg-black relative z-10 border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading badge="Dúvidas" title="F.A.Q" />
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-white/5 rounded-3xl overflow-hidden">
              <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="w-full flex items-center justify-between p-8 text-left bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
                <span className="text-lg font-bold text-white uppercase tracking-tight">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-[#2B00C8] transition-transform ${openIndex === i ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                    <div className="p-8 pt-0 text-white/40 text-lg leading-relaxed">{faq.a}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Audience = () => (
  <section id="processo" className="py-24 md:py-40 bg-black relative z-10">
    <div className="max-w-7xl mx-auto px-6">
      <SectionHeading badge="Perfil Ideal" title="Quem nós escalamos" subtitle="Buscamos parceiros que valorizam dados e engenharia acima de palpites." />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-10 md:p-16 rounded-[4rem] bg-[#080808] border border-[#2B00C8]/20 shadow-xl">
          <h3 className="text-3xl font-bold mb-10 flex items-center gap-5 uppercase text-white tracking-tight">O SEU PERFIL <CheckCircle2 className="text-[#2B00C8] w-8 h-8" /></h3>
          <ul className="space-y-6">
            {["Marcas DTC faturamento > R$ 100k/mês", "E-commerces em fase de escala vertical", "Negócios focados em lucro e LTV", "Startups escalando pós-rodada"].map((item, i) => (
              <li key={i} className="flex items-start gap-5 text-white/90 text-lg font-medium"><CheckCircle2 className="w-6 h-6 text-[#2B00C8] flex-shrink-0 mt-1" />{item}</li>
            ))}
          </ul>
        </div>
        <div className="p-10 md:p-16 rounded-[4rem] bg-[#080808]/40 border border-white/5 opacity-40">
          <h3 className="text-3xl font-bold mb-10 flex items-center gap-5 text-white/40 uppercase tracking-tight">NÃO É PARA <XCircle className="w-8 h-8" /></h3>
          <ul className="space-y-6">
            {["Quem busca 'ficar rico rápido'", "Negócios sem produto validado", "Empresas sem foco em retenção"].map((item, i) => (
              <li key={i} className="flex items-start gap-5 text-white/40 text-lg font-medium"><XCircle className="w-6 h-6 flex-shrink-0 mt-1" />{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentText, setCurrentText] = useState(0);
  const texts = ["AUMENTE SEU ROI", "ESCALE SUA EMPRESA", "OTIMIZE VENDAS"];
  
  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 600);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isVisible, texts.length]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 100, opacity: 0 }} className="fixed bottom-10 left-0 right-0 z-[120] px-6 pointer-events-none">
          <div className="max-w-2xl mx-auto bg-black/70 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-3 flex items-center justify-between pointer-events-auto shadow-3xl">
            <div className="flex items-center gap-4 px-6">
              <div className="w-10 h-10 rounded-2xl brand-gradient flex items-center justify-center text-white"><TrendingUp className="w-5 h-5" /></div>
              <AnimatePresence mode="wait">
                <motion.p 
                  key={currentText}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="text-sm font-bold uppercase tracking-[0.1em] hidden sm:block"
                >
                  {texts[currentText]}
                </motion.p>
              </AnimatePresence>
            </div>
            <a href="#contato" className="brand-gradient text-white px-8 md:px-12 py-4 rounded-[1.5rem] text-[11px] font-bold uppercase tracking-widest active:scale-95 shadow-xl whitespace-nowrap">Agendar Consultoria</a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const FinalCTA = () => (
  <section id="contato" className="py-32 md:py-48 brand-gradient relative overflow-hidden z-10 px-6">
    <div className="max-w-5xl mx-auto relative z-10 text-center text-white">
      <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} className="text-5xl md:text-[8rem] font-bold mb-12 tracking-[0.05em] uppercase leading-[0.85]">VAMOS ESCALAR <br /> DE VERDADE?</motion.h2>
      <button className="bg-white text-black px-12 md:px-20 py-7 md:py-10 rounded-full font-bold text-lg md:text-3xl hover:scale-105 transition-all uppercase tracking-widest shadow-3xl active:scale-95">RESERVAR MINHA VAGA</button>
      <p className="mt-12 text-white/60 text-sm md:text-lg font-medium uppercase tracking-[0.3em] font-bold">Apenas 2 novas vagas para Q2 2025</p>
    </div>
    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/10 blur-[200px] rounded-full -translate-y-1/2 translate-x-1/2 animate-pulse" />
  </section>
);

const Footer = () => (
  <footer className="py-20 md:py-32 bg-black relative z-10 border-t border-white/5 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-16 mb-24">
        <Logo className="h-10 md:h-12" />
        <div className="grid grid-cols-2 md:flex gap-12 md:gap-24">
          <div className="space-y-6">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#2B00C8]">Navegação</h4>
            <ul className="space-y-4 text-[13px] text-white/40 font-medium uppercase tracking-widest">
              <li><a href="#processo" className="hover:text-white transition-colors">metodologia</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">ecosistema</a></li>
              <li><a href="#resultados" className="hover:text-white transition-colors">resultados</a></li>
              <li><a href="#integracoes" className="hover:text-white transition-colors">integrações</a></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#8E40D2]">Company</h4>
            <ul className="space-y-4 text-[13px] text-white/40 font-medium uppercase tracking-widest">
              <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Termos</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Estratégia</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between gap-8 text-[10px] font-bold uppercase tracking-[0.3em] text-white/20 pb-24 md:pb-12">
        <p>© 2025 VERSLO PERFORMANCE ENGINE. DATA-DRIVEN GROWTH FOR SCALE-UPS.</p>
        <p className="flex items-center gap-2">Built for Performance <Zap className="w-3 h-3 text-[#2B00C8]" /></p>
      </div>
    </div>
  </footer>
);

const App = () => (
  <div className="antialiased selection:bg-[#2B00C8] selection:text-white overflow-x-hidden font-medium">
    <Navbar />
    <Hero />
    <SuccessCases />
    <Services />
    <IntegrationBar />
    <StatsSection />
    <MethodologySection />
    <DevelopmentSection />
    <Audience />
    <FAQSection />
    <FinalCTA />
    <Footer />
    <FloatingCTA />
  </div>
);

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<App />);
}
