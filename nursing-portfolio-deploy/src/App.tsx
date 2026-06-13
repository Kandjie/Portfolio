import { useState, useEffect } from "react";
import {
  Stethoscope,
  Heart,
  GraduationCap,
  MapPin,
  Mail,
  Phone,
  Calendar,
  Clock,
  ChevronDown,
  Play,
  Upload,
  CheckCircle2,
  Users,
  Brain,
  Smile,
  Shield,
  HandHeart,
  Award,
  BookOpen,
  BriefcaseMedical,
  FileText,
  Download,
  Send,
  ExternalLink,
  Quote,
  Zap,
  Eye,
  Target,
  Cross,
  HeartPulse,
  Sparkles,
  Menu,
  X,
} from "lucide-react";

function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}

/* ──────────────── Data ──────────────── */

const navigation = [
  { label: "Start", href: "#hero" },
  { label: "Über mich", href: "#about" },
  { label: "Qualifikationen", href: "#qualifications" },
  { label: "Erfahrung", href: "#experience" },
  { label: "Video", href: "#video" },
  { label: "Kontakt", href: "#contact" },
];

const softSkills = [
  { icon: Heart, label: "Empathie", desc: "Einfühlsamer Umgang mit Patienten und Angehörigen" },
  { icon: Users, label: "Teamfähigkeit", desc: "Gerne arbeite ich im interdisziplinären Team" },
  { icon: Brain, label: "Lernbereitschaft", desc: "Ständige Weiterbildung ist für mich selbstverständlich" },
  { icon: Smile, label: "Belastbarkeit", desc: "Ich bleibe auch in stressigen Situationen ruhig" },
  { icon: Shield, label: "Verantwortung", desc: "Verantwortungsbewusstsein steht an erster Stelle" },
  { icon: HandHeart, label: "Hilfsbereitschaft", desc: "Anderen zu helfen ist meine Berufung" },
];

const qualifications = [
  { label: "Sprachkenntnisse", items: ["Deutsch (C1)", "Englisch (B2)"] },
  { label: "Schulabschluss", items: ["Mittlere Reife / Abitur"] },
  { label: "Zertifikate", items: ["Erste-Hilfe-Kurs", "Pflegepraktikum-Zertifikat"] },
  { label: "EDV-Kenntnisse", items: ["MS Office", "Pflegedokumentation"] },
];

const experience = [
  {
    year: "2024 – 2025",
    title: "Praktikum in der Altenpflege",
    org: "Seniorenresidenz Sonnenhof",
    desc: "Unterstützung bei der Grundpflege, Mobilisation und Betreuung von Senioren. Einblick in Pflegedokumentation und Medikamentenvergabe.",
    icon: BriefcaseMedical,
  },
  {
    year: "2024",
    title: "Erste-Hilfe-Kurs",
    org: "Deutsches Rotes Kreuz",
    desc: "Umfassende Ausbildung in lebensrettenden Sofortmaßnahmen und Notfallmanagement.",
    icon: Cross,
  },
  {
    year: "2023 – 2024",
    title: "Ehrenamtliche Tätigkeit",
    org: "Nachbarschaftshilfe e.V.",
    desc: "Regelmäßige Betreuung und Begleitung älterer Menschen im Alltag – Einkäufe, Arztbesuche, Gesellschaft leisten.",
    icon: HandHeart,
  },
  {
    year: "2022 – 2023",
    title: "Berufsorientierung Pflege",
    org: "Berufsbildende Schule",
    desc: "Schwerpunkt Gesundheit & Pflege mit Einblicken in verschiedene Pflegeberufe und Krankenhauspraktika.",
    icon: GraduationCap,
  },
];

/* ──────────────── Components ──────────────── */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-white/80 backdrop-blur-xl shadow-lg shadow-pflege-900/5 border-b border-pflege-100/50"
          : "bg-transparent"
      )}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-18">
          <a href="#hero" className="flex items-center gap-2.5 group">
            <div
              className={cn(
                "w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-500",
                scrolled ? "pflege-gradient" : "bg-white/20 backdrop-blur-sm"
              )}
            >
              <HeartPulse className={cn("w-5 h-5 transition-colors", scrolled ? "text-white" : "text-white")} />
            </div>
            <span
              className={cn(
                "font-bold text-base tracking-tight transition-colors duration-500",
                scrolled ? "text-pflege-800" : "text-white"
              )}
            >
              Pflege<span className="text-pflege-400">Bewerbung</span>
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-300",
                  scrolled
                    ? "text-slate-600 hover:text-pflege-700 hover:bg-pflege-50"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                )}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className={cn(
                "ml-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300",
                scrolled
                  ? "pflege-gradient text-white shadow-lg shadow-pflege-500/20 hover:shadow-pflege-500/30 hover:scale-105"
                  : "bg-white text-pflege-700 shadow-lg shadow-white/10 hover:shadow-white/20 hover:scale-105"
              )}
            >
              Jetzt bewerben
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={cn(
              "md:hidden p-2 rounded-lg transition-colors",
              scrolled ? "text-pflege-700 hover:bg-pflege-50" : "text-white hover:bg-white/10"
            )}
            aria-label="Menü"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 glass-card mt-2 p-4 space-y-1">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-slate-700 hover:text-pflege-700 hover:bg-pflege-50 font-medium text-sm transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="block mt-2 px-4 py-2.5 rounded-lg text-sm font-semibold pflege-gradient text-white text-center"
            >
              Jetzt bewerben
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      />
      <div className="absolute inset-0 hero-overlay" />

      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-[10%] w-20 h-20 rounded-full bg-pflege-400/10 blur-2xl float-animation" />
        <div className="absolute top-40 right-[15%] w-32 h-32 rounded-full bg-heart-400/8 blur-3xl float-animation" style={{ animationDelay: "2s" }} />
        <div className="absolute bottom-32 left-[20%] w-24 h-24 rounded-full bg-pflege-300/10 blur-2xl float-animation" style={{ animationDelay: "4s" }} />
        {/* Cross pattern */}
        {[...Array(12)].map((_, i) => (
          <Cross
            key={i}
            className="absolute text-white/5 w-4 h-4"
            style={{
              top: `${Math.random() * 90}%`,
              left: `${Math.random() * 90}%`,
              transform: `rotate(${Math.random() * 360}deg) scale(${0.5 + Math.random() * 1})`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center py-20">
        <div className="slide-up space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/90 text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4 text-pflege-300" />
            <span>Ausbildung 2025 / 2026</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] text-balance">
            Ihre Zukunft in
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pflege-200 via-white to-pflege-300">
              besten Händen
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed text-balance">
            Engagiert, einfühlsam und bereit für die Ausbildung zum{" "}
            <strong className="text-white font-semibold">Pflegefachmann</strong>.
            Mit Leidenschaft für Menschen und einem Herzen für die Pflege.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <a
              href="#video"
              className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white text-pflege-800 font-semibold text-base shadow-2xl shadow-black/20 hover:shadow-black/30 hover:scale-105 transition-all duration-300"
            >
              <Play className="w-5 h-5 text-heart-500 group-hover:scale-110 transition-transform" />
              Bewerbungsvideo ansehen
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold text-base hover:bg-white/20 hover:scale-105 transition-all duration-300"
            >
              <Mail className="w-5 h-5" />
              Kontakt aufnehmen
            </a>
          </div>

          {/* Quick info cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto pt-8">
            {[
              { icon: MapPin, label: "Standort", value: "Deutschland" },
              { icon: Calendar, label: "Start", value: "August/September 2025" },
              { icon: Clock, label: "Ausbildungsdauer", value: "3 Jahre" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/8 backdrop-blur-sm border border-white/10 text-left"
              >
                <item.icon className="w-5 h-5 text-pflege-300 shrink-0" />
                <div>
                  <div className="text-white/60 text-xs font-medium">{item.label}</div>
                  <div className="text-white text-sm font-semibold">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2 text-white/50">
            <span className="text-xs font-medium tracking-widest uppercase">Mehr erfahren</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-28 px-4 sm:px-6 section-pattern">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left – Image */}
          <div className="relative">
            <div className="relative w-full max-w-md mx-auto aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl shadow-pflege-900/15">
              {/* Placeholder image with nursing theme */}
              <div className="absolute inset-0 pflege-gradient flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center">
                    <Stethoscope className="w-12 h-12 text-white" />
                  </div>
                  <p className="text-white/80 text-sm">Ihr Foto hier</p>
                </div>
              </div>
              {/* Decorative ring */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl bg-pflege-200/30 -z-10" />
              <div className="absolute -top-4 -left-4 w-24 h-24 rounded-2xl bg-heart-200/30 -z-10" />
            </div>

            {/* Floating badges */}
            <div className="absolute -bottom-2 left-2 glass-card px-4 py-2.5 flex items-center gap-2 shadow-lg">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 pulse-ring" />
              <span className="text-sm font-semibold text-slate-700">Verfügbar für Ausbildung</span>
            </div>
          </div>

          {/* Right – Content */}
          <div className="space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-pflege-600 font-semibold text-sm tracking-wide uppercase mb-3">
                <Heart className="w-4 h-4 fill-pflege-500 text-pflege-500" /> Über mich
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
                Mit Herz und <span className="gradient-text">Kompetenz</span> für Menschen da sein
              </h2>
            </div>

            <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
              Schon früh habe ich meine Leidenschaft für die Arbeit mit Menschen entdeckt. Die Entscheidung,
              Pflegefachmann zu werden, kommt von Herzen – ich möchte Menschen in verletzlichen Momenten
              zur Seite stehen, ihnen Würde und Sicherheit geben und mit fachlicher Kompetenz zur Genesung beitragen.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Meine Stärken liegen in meiner ruhigen, einfühlsamen Art und meiner Fähigkeit, auch in herausfordernden
              Situationen den Überblick zu behalten. Ich bin überzeugt: Ein Lächeln und ein offenes Ohr sind
              genauso wichtig wie medizinisches Fachwissen.
            </p>

            {/* Motivation */}
            <div className="glass-card p-5 space-y-3">
              <div className="flex items-start gap-3">
                <Quote className="w-5 h-5 text-pflege-500 shrink-0 mt-0.5" />
                <p className="text-slate-700 italic leading-relaxed text-sm sm:text-base">
                  Die Pflege braucht nicht nur Wissen, sondern vor allem Menschlichkeit. Ich möchte beides vereinen –
                  als vertrauensvolle Begleitung für Patienten und als kompetentes Mitglied eines Pflegeteams.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-2 text-slate-600 text-sm">
                <MapPin className="w-4 h-4 text-pflege-500" />
                <span>Deutschlandweit flexibel</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 text-sm">
                <Target className="w-4 h-4 text-pflege-500" />
                <span>Ausbildung Pflegefachmann</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 text-sm">
                <Calendar className="w-4 h-4 text-pflege-500" />
                <span>Start: 2025</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function QualificationsSection() {
  return (
    <section id="qualifications" className="py-20 sm:py-28 px-4 sm:px-6 pflege-gradient-light">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 text-pflege-600 font-semibold text-sm tracking-wide uppercase mb-3">
            <Award className="w-4 h-4" /> Qualifikationen
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
            Was mich <span className="gradient-text">auszeichnet</span>
          </h2>
          <p className="text-slate-500 mt-3 text-balance">
            Hier ein Überblick über meine wichtigsten Qualifikationen und Soft Skills,
            die mich zur idealen Besetzung für die Ausbildung machen.
          </p>
        </div>

        {/* Qualification Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {qualifications.map((q) => (
            <div key={q.label} className="glass-card glass-card-hover p-5">
              <h3 className="font-bold text-pflege-800 mb-3 text-sm uppercase tracking-wide">{q.label}</h3>
              <ul className="space-y-1.5">
                {q.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-pflege-500 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Soft Skills */}
        <div className="text-center mb-10">
          <h3 className="text-2xl font-bold text-slate-900 mb-8">Meine Stärken im Überblick</h3>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {softSkills.map((skill) => (
            <div
              key={skill.label}
              className="glass-card glass-card-hover p-6 flex items-start gap-4 group"
            >
              <div className="w-12 h-12 rounded-xl bg-pflege-100 flex items-center justify-center shrink-0 group-hover:bg-pflege-200 transition-colors">
                <skill.icon className="w-6 h-6 text-pflege-600" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 mb-1">{skill.label}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{skill.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 text-pflege-600 font-semibold text-sm tracking-wide uppercase mb-3">
            <BookOpen className="w-4 h-4" /> Erfahrung
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
            Mein <span className="gradient-text">Werdegang</span>
          </h2>
          <p className="text-slate-500 mt-3 text-balance">
            Praktische Erfahrungen und erste Schritte auf dem Weg in die professionelle Pflege.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-5 sm:left-1/2 top-0 bottom-0 w-0.5 timeline-line sm:-translate-x-px hidden sm:block" />
          <div className="absolute left-5 top-0 bottom-0 w-0.5 timeline-line sm:hidden" />

          <div className="space-y-8">
            {experience.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={item.title}
                  className={cn(
                    "relative flex flex-col sm:flex-row gap-4 sm:gap-8",
                    isEven ? "sm:flex-row" : "sm:flex-row-reverse"
                  )}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-5 sm:left-1/2 -translate-x-[13px] z-10">
                    <div className="w-[26px] h-[26px] rounded-full bg-white border-4 border-pflege-500 shadow-md flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-pflege-600" />
                    </div>
                  </div>

                  {/* Card */}
                  <div className={cn("ml-12 sm:ml-0 sm:w-[calc(50%-2rem)]", !isEven && "sm:ml-0")}>
                    <div className="glass-card glass-card-hover p-5 sm:p-6">
                      <span className="inline-block px-3 py-1 rounded-full bg-pflege-100 text-pflege-700 text-xs font-semibold mb-3">
                        {item.year}
                      </span>
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-pflege-100 flex items-center justify-center shrink-0">
                          <item.icon className="w-5 h-5 text-pflege-600" />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-800">{item.title}</h3>
                          <p className="text-pflege-600 text-sm font-medium mb-2">{item.org}</p>
                          <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Spacer for other side */}
                  <div className="hidden sm:block sm:w-[calc(50%-2rem)]" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function VideoSection() {
  const [videoMode, setVideoMode] = useState<"upload" | "youtube">("youtube");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [showVideo, setShowVideo] = useState(true);

  const getYouTubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  const handleFile = (file: File) => {
    if (file.type.startsWith("video/")) {
      setVideoFile(file);
      setShowVideo(true);
    }
  };

  return (
    <section id="video" className="py-20 sm:py-28 px-4 sm:px-6 pflege-gradient">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 text-pflege-200 font-semibold text-sm tracking-wide uppercase mb-3">
            <Play className="w-4 h-4 fill-pflege-200" /> Bewerbungsvideo
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
            Lernen Sie mich <span className="text-pflege-200">persönlich</span> kennen
          </h2>
          <p className="text-pflege-200/80 mt-3 text-balance">
            Mein Bewerbungsvideo – ein authentischer Einblick in meine Motivation, meine Persönlichkeit
            und meine Begeisterung für die Pflege.
          </p>
        </div>

        {/* Video Toggle */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-white/10 backdrop-blur-sm rounded-xl p-1 gap-1">
            <button
              onClick={() => setVideoMode("youtube")}
              className={cn(
                "px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300",
                videoMode === "youtube"
                  ? "bg-white text-pflege-800 shadow-lg"
                  : "text-white/70 hover:text-white"
              )}
            >
              <ExternalLink className="w-4 h-4 inline mr-1.5" />
              YouTube / Video-Link
            </button>
            <button
              onClick={() => setVideoMode("upload")}
              className={cn(
                "px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300",
                videoMode === "upload"
                  ? "bg-white text-pflege-800 shadow-lg"
                  : "text-white/70 hover:text-white"
              )}
            >
              <Upload className="w-4 h-4 inline mr-1.5" />
              Video hochladen
            </button>
          </div>
        </div>

        {/* YouTube Mode */}
        {videoMode === "youtube" && (
          <div className="space-y-6">
            <div className="flex gap-3 max-w-xl mx-auto">
              <input
                type="text"
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                placeholder="YouTube-Link hier einfügen (z.B. https://youtube.com/...)"
                className="flex-1 px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 text-white placeholder-white/40 text-sm outline-none focus:border-pflege-300 focus:ring-2 focus:ring-pflege-400/30 transition-all"
              />
              <button
                onClick={() => setShowVideo(true)}
                className="px-5 py-3 rounded-xl bg-white text-pflege-800 font-semibold text-sm hover:bg-pflege-50 transition-colors flex items-center gap-1.5"
              >
                <Eye className="w-4 h-4" /> Anzeigen
              </button>
            </div>

            {/* Video embed */}
            {showVideo && (
              <div className="relative max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-2xl shadow-black/30">
                <div className="aspect-video bg-pflege-900/50">
                  {getYouTubeId(youtubeUrl) ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${getYouTubeId(youtubeUrl)}?rel=0&modestbranding=1`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                      title="Bewerbungsvideo"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-white/60 p-8">
                      <Play className="w-20 h-20 text-white/20 mb-4" />
                      <p className="text-lg font-medium text-white/40">
                        {youtubeUrl
                          ? "Ungültiger YouTube-Link. Bitte überprüfen Sie die URL."
                          : "Fügen Sie oben einen YouTube-Link ein, um Ihr Video anzuzeigen."}
                      </p>
                      {!youtubeUrl && (
                        <p className="text-sm text-white/30 mt-2">
                          Oder wechseln Sie zum Upload-Tab, um eine Videodatei hochzuladen.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Upload Mode */}
        {videoMode === "upload" && (
          <div className="space-y-6">
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                const file = e.dataTransfer.files[0];
                if (file) handleFile(file);
              }}
              className={cn(
                "max-w-2xl mx-auto rounded-2xl p-10 sm:p-14 text-center transition-all duration-300 cursor-pointer",
                "video-upload-zone",
                dragOver && "border-pflege-300 bg-pflege-100/40 scale-[1.02]"
              )}
            >
              <input
                type="file"
                accept="video/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFile(file);
                }}
                className="hidden"
                id="video-upload"
              />
              <label htmlFor="video-upload" className="cursor-pointer">
                <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/20 transition-all">
                  <Upload className="w-10 h-10 text-white" />
                </div>
                <p className="text-white font-semibold text-lg mb-2">
                  {videoFile ? videoFile.name : "Bewerbungsvideo hier ablegen"}
                </p>
                <p className="text-pflege-200/70 text-sm mb-4">
                  {videoFile
                    ? `${(videoFile.size / (1024 * 1024)).toFixed(1)} MB – Klicken zum Ersetzen`
                    : "MP4, MOV oder WebM (max. 500 MB) – oder klicken zum Auswählen"}
                </p>
                {!videoFile && (
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 text-white text-sm font-medium hover:bg-white/25 transition-all">
                    <Upload className="w-4 h-4" /> Datei auswählen
                  </span>
                )}
              </label>
            </div>

            {/* Video preview */}
            {videoFile && showVideo && (
              <div className="max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-2xl shadow-black/30">
                <video controls className="w-full aspect-video bg-black">
                  <source src={URL.createObjectURL(videoFile)} type={videoFile.type} />
                  Ihr Browser unterstützt keine Videowiedergabe.
                </video>
              </div>
            )}

            {videoFile && !showVideo && (
              <div className="text-center">
                <button
                  onClick={() => setShowVideo(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-pflege-800 font-semibold hover:bg-pflege-50 transition-colors"
                >
                  <Play className="w-5 h-5" /> Video anzeigen
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tips */}
        <div className="max-w-3xl mx-auto mt-10 glass-card p-5 !bg-white/8 !border-white/10">
          <div className="flex items-start gap-3">
            <Zap className="w-5 h-5 text-pflege-300 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-white text-sm mb-1.5">Tipps für Ihr Bewerbungsvideo</h4>
              <ul className="text-pflege-200/70 text-sm space-y-1">
                <li>• Stellen Sie sich kurz vor und erklären Sie Ihre Motivation für die Pflege</li>
                <li>• Erzählen Sie von Ihren relevanten Erfahrungen und Stärken</li>
                <li>• Halten Sie das Video zwischen 1–3 Minuten</li>
                <li>• Achten Sie auf gute Beleuchtung und einen ruhigen Hintergrund</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, send to backend
    console.log("Contact form:", formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 px-4 sm:px-6 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 text-pflege-600 font-semibold text-sm tracking-wide uppercase mb-3">
            <Send className="w-4 h-4" /> Kontakt
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
            Ich freue mich auf <span className="gradient-text">Ihre Nachricht</span>
          </h2>
          <p className="text-slate-500 mt-3 text-balance">
            Sie haben Fragen oder möchten mich persönlich kennenlernen?
            Schreiben Sie mir – ich melde mich zeitnah bei Ihnen.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact info */}
          <div className="space-y-4">
            {[
              { icon: Mail, label: "E-Mail", value: "bewerbung@pflegefachmann.de", href: "mailto:bewerbung@pflegefachmann.de" },
              { icon: Phone, label: "Telefon", value: "+49 123 4567890", href: "tel:+491234567890" },
              { icon: MapPin, label: "Standort", value: "Deutschlandweit", href: null },
            ].map((item) => (
              <div key={item.label} className="glass-card glass-card-hover p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-pflege-100 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-pflege-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-slate-800 font-semibold hover:text-pflege-600 transition-colors text-sm sm:text-base">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-slate-800 font-semibold text-sm sm:text-base">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Availability */}
            <div className="glass-card p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-2.5 h-2.5 rounded-full bg-green-500 pulse-ring" />
                <span className="text-sm font-semibold text-green-700">Verfügbar für Gespräche</span>
              </div>
              <p className="text-xs text-slate-500">
                Ich freue mich auf die Gelegenheit, mich in einem persönlichen Gespräch vorzustellen.
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-2">
            <div className="glass-card p-6 sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-9 h-9 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">Vielen Dank!</h3>
                  <p className="text-slate-500">Ihre Nachricht wurde erfolgreich gesendet. Ich melde mich zeitnah bei Ihnen.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm placeholder:text-slate-400 outline-none focus:border-pflege-400 focus:ring-2 focus:ring-pflege-100 transition-all"
                        placeholder="Ihr vollständiger Name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">E-Mail *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm placeholder:text-slate-400 outline-none focus:border-pflege-400 focus:ring-2 focus:ring-pflege-100 transition-all"
                        placeholder="ihre@email.de"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Nachricht *</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm placeholder:text-slate-400 outline-none focus:border-pflege-400 focus:ring-2 focus:ring-pflege-100 transition-all resize-none"
                      placeholder="Ihre Nachricht – gerne mit Informationen zu Ihrer Einrichtung und dem Bewerbungsprozess..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl pflege-gradient text-white font-semibold text-base shadow-xl shadow-pflege-500/20 hover:shadow-pflege-500/30 hover:scale-[1.02] transition-all duration-300"
                  >
                    <Send className="w-4 h-4" /> Nachricht senden
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DownloadSection() {
  return (
    <section className="py-16 px-4 sm:px-6 bg-white border-y border-slate-100">
      <div className="max-w-4xl mx-auto">
        <div className="glass-card p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
          <div className="w-14 h-14 rounded-2xl pflege-gradient flex items-center justify-center shrink-0">
            <FileText className="w-7 h-7 text-white" />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h3 className="text-lg font-bold text-slate-800 mb-1">Meine Bewerbungsunterlagen</h3>
            <p className="text-sm text-slate-500">
              Laden Sie meinen Lebenslauf, Motivationsschreiben und relevante Zertifikate herunter.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); alert("Lebenslauf-PDF würde hier heruntergeladen werden."); }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-semibold text-sm hover:bg-slate-200 transition-colors"
            >
              <Download className="w-4 h-4" /> Lebenslauf
            </a>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); alert("Motivationsschreiben würde hier heruntergeladen werden."); }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl pflege-gradient text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-pflege-500/20"
            >
              <Download className="w-4 h-4" /> Motivationsschreiben
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-pflege-950 text-pflege-200/60 py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg pflege-gradient flex items-center justify-center">
            <HeartPulse className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-medium text-pflege-200/90">PflegeBewerbung 2025</span>
        </div>
        <p className="text-xs text-center">
          © {new Date().getFullYear()} – Bewerbung zur Ausbildung als Pflegefachmann. Alle Rechte vorbehalten.
        </p>
        <div className="flex gap-4">
          {navigation.slice(0, 4).map((item) => (
            <a key={item.href} href={item.href} className="text-xs hover:text-pflege-200 transition-colors">
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ──────────────── Main App ──────────────── */

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <QualificationsSection />
        <ExperienceSection />
        <VideoSection />
        <DownloadSection />
        <ContactSection />
      </main>
      <Footer />

      {/* Floating CTA (mobile) */}
      <div className="fixed bottom-6 right-6 z-40 lg:hidden">
        <a
          href="#contact"
          className="flex items-center gap-2 px-5 py-3 rounded-full pflege-gradient text-white font-semibold text-sm shadow-2xl shadow-pflege-500/30 hover:scale-105 transition-transform pulse-ring"
        >
          <Mail className="w-4 h-4" />
          Kontakt
        </a>
      </div>
    </div>
  );
}
