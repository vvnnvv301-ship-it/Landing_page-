import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Zap,
  TrendingUp,
  Code,
  Gift,
  Rocket,
  ArrowLeft,
  ArrowRight,
  Globe,
  Users,
  BarChart3,
  Radar
} from 'lucide-react';
import './index.css';

// ============================================
// TRANSLATION DICTIONARY (UZ / EN / RU)
// ============================================
const translations = {
  uz: {
    // Navigation
    nav: {
      home: "Bosh Sahifa",
      features: "Xususiyatlar",
      partners: "Hamkorlar",
      login: "Hamkorlar Uchun Kirish"
    },
    // Hero Section
    hero: {
      title: "Sizning Brendingiz — Har Bir Hikoya Qahramoni",
      subtitle: "Mijozlaringizni brend elchilariga aylantiring. AI logotipingizni suratning tabiiy qismiga — kiyim, yorug'lik yoki fonga aylantirib, brendingizni viral qiladi.",
      ctaPrimary: "Brend Tajribasini Boshlash",
      beforeLabel: "❌ Oddiy Selfi",
      beforeDesc: "Ijtimoiy tarmoqdagi minglab oddiy rasmlardan biri",
      afterLabel: "✨ NAMUNA MAVZU: Sevimli Hayvoningiz",
      afterDesc: "Bu faqat bitta misol. Bizda foydalanuvchilaringizni viral qahramonlarga aylantiradigan yana 15+ mavzular bor."
    },
    // Stats
    stats: [
      { value: "10 Soniya", label: "Selfidan San'at Asarigacha" },
      { value: "15 Mavzu", label: "Maxsus Brend Uslublari" },
      { value: "Cheksiz", label: "Viral Imkoniyat" }
    ],
    // ROI Loop
    roiLoop: {
      title: "💰 Pul Ishlab Chiqaruvchi ROI Tizimi",
      steps: [
        {
          title: "API Integratsiya",
          desc: "5 daqiqada platformangizga ulang. Texnik bilim talab qilinmaydi."
        },
        {
          title: "5 Bepul Kredit",
          desc: "Foydalanuvchilar bepul sinab ko'radi va o'z o'zgarishlarini sevib qoladi."
        },
        {
          title: "Viral O'sish",
          desc: "Instagram va TikTok-da tarqatishadi. Sizning logotipingiz har bir postda."
        },
        {
          title: "Trend Analizi",
          desc: "Biz bozor trendlarini tahlil qilib, platformani doimiy yangilab boramiz."
        }
      ]
    },
    // Partners
    partners: {
      title: "Innovatsion Hamkorlar",
      subtitle: "Yetakchi kompaniyalar bizga ishonishadi"
    },
    // Footer
    footer: {
      tagline: "AI-powered viral marketing platformasi",
      cta: "Bozoringizda AI yetakchisi bo'lishga tayyormisiz? Hamkorlikni bugun boshlang.",
      rights: "Barcha huquqlar himoyalangan"
    }
  },
  en: {
    // Navigation
    nav: {
      home: "Home",
      features: "Features",
      partners: "Partners",
      login: "Partner Login"
    },
    // Hero Section
    hero: {
      title: "Your Brand is the Hero of Every Story",
      subtitle: "Turn your customers into brand ambassadors. Our AI deeply integrates your brand into the scene—as neon lights, fabric, or textures—making it a seamless part of the art.",
      ctaPrimary: "Launch Your Brand Experience",
      beforeLabel: "❌ Regular Selfie",
      beforeDesc: "Just another photo in a crowded feed",
      afterLabel: "✨ EXAMPLE THEME: Your Favorite Animal",
      afterDesc: "This is just one example. We have 15+ other styles to turn your users into viral brand heroes."
    },
    // Stats
    stats: [
      { value: "10 Seconds", label: "From Selfie to Masterpiece" },
      { value: "15 Themes", label: "Custom Brand Styles" },
      { value: "∞ Infinite", label: "Viral Potential" }
    ],
    // ROI Loop
    roiLoop: {
      title: "💰 The ROI Loop That Prints Money",
      steps: [
        {
          title: "API Integration",
          desc: "Connect to your platform in 5 minutes. No technical knowledge required."
        },
        {
          title: "5 Free Credits",
          desc: "Users try your branded experience for free. They fall in love with their transformation."
        },
        {
          title: "Viral Growth",
          desc: "They share on Instagram, TikTok. Your logo is in every post. Free marketing."
        },
        {
          title: "Trend Analysis",
          desc: "We analyze market trends and continuously update the platform for you."
        }
      ]
    },
    // Partners
    partners: {
      title: "Innovation Partners",
      subtitle: "Trusted by leading companies"
    },
    // Footer
    footer: {
      tagline: "AI-powered viral marketing platform",
      cta: "Ready to Own AI in Your Market? Start Your Partnership Today.",
      rights: "All rights reserved"
    }
  },
  ru: {
    // Navigation
    nav: {
      home: "Главная",
      features: "Функции",
      partners: "Партнеры",
      login: "Вход для Партнеров"
    },
    // Hero Section
    hero: {
      title: "Ваш Бренд — Герой Каждой Истории",
      subtitle: "Превратите клиентов в амбассадоров бренда. ИИ вплетает ваш логотип в саму сцену — как неон, принт на одежде или освещение — создавая вирусный шедевр.",
      ctaPrimary: "Запустить Брендовый Опыт",
      beforeLabel: "❌ Обычное Селфи",
      beforeDesc: "Просто еще одно фото в переполненной ленте",
      afterLabel: "✨ ПРИМЕР ТЕМЫ: Любимое Животное",
      afterDesc: "Это лишь один пример. У нас более 15 стилей для превращения пользователей в вирусных героев бренда."
    },
    // Stats
    stats: [
      { value: "10 Секунд", label: "От Селфи до Шедевра" },
      { value: "15 Тем", label: "Кастомные Брендовые Стили" },
      { value: "∞ Бесконечно", label: "Вирусный Потенциал" }
    ],
    // ROI Loop
    roiLoop: {
      title: "💰 ROI Цикл, Который Печатает Деньги",
      steps: [
        {
          title: "API Интеграция",
          desc: "Подключитесь к вашей платформе за 5 минут. Технические знания не требуются."
        },
        {
          title: "5 Бесплатных Кредитов",
          desc: "Пользователи пробуют ваш брендовый опыт бесплатно. Они влюбляются в свою трансформацию."
        },
        {
          title: "Вирусный Рост",
          desc: "Они делятся в Instagram, TikTok. Ваш логотип в каждом посте. Бесплатный маркетинг."
        },
        {
          title: "Анализ Трендов",
          desc: "Мы анализируем рыночные тренды и постоянно обновляем платформу для вас."
        }
      ]
    },
    // Partners
    partners: {
      title: "Инновационные Партнеры",
      subtitle: "Нам доверяют ведущие компании"
    },
    // Footer
    footer: {
      tagline: "AI-платформа для вирального маркетинга",
      cta: "Готовы стать лидером AI на вашем рынке? Начните партнерство сегодня.",
      rights: "Все права защищены"
    }
  }
};

// ============================================
// LANGUAGE SWITCHER - Now integrated into Navigation
// ============================================

// ============================================
// NAVIGATION COMPONENT
// ============================================
function Navigation({ t, language, setLanguage }) {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-space-navy/80 backdrop-blur-lg border-b border-white/10"
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">

        {/* 1. LOGO - LEFT */}
        <div className="flex items-center gap-3">
          <img
            src="/logo-icon.png"
            alt="Smart AI Studio Icon"
            className="h-12 w-12 object-contain drop-shadow-lg"
          />
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            Smart AI Studio
          </span>
        </div>

        {/* 2. CENTER LINKS - Absolutely positioned for perfect centering */}
        <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          <a href="#home" className="text-sm font-medium text-gray-400 hover:text-electric-cyan transition-colors">
            {t.nav.home}
          </a>
          <a href="#features" className="text-sm font-medium text-gray-400 hover:text-electric-cyan transition-colors">
            {t.nav.features}
          </a>
          <a href="#partners" className="text-sm font-medium text-gray-400 hover:text-electric-cyan transition-colors">
            {t.nav.partners}
          </a>
        </div>

        {/* 3. RIGHT SIDE - Language Switcher + CTA */}
        <div className="flex items-center gap-4">
          {/* Language Switcher - Pill Shape */}
          <div className="flex items-center bg-white/5 rounded-full p-1 border border-white/10">
            {['uz', 'en', 'ru'].map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${language === lang
                  ? 'bg-electric-cyan text-space-navy shadow-lg'
                  : 'text-gray-500 hover:text-white'
                  }`}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

      </div>
    </motion.nav>
  );
}

// ============================================
// BEFORE/AFTER SLIDER COMPONENT
// ============================================
/*
  IMAGE GENERATION PROMPTS FOR DEVELOPER:
  
  BEFORE IMAGE (Prompt A):
  "Realistic selfie of a young professional male, poor office fluorescent lighting, 
  tired expression, grainy phone camera quality."
  
  AFTER IMAGE (Prompt B):
  "Cinematic 8k portrait of the same man as a futuristic tech hero, wearing a tactical 
  jacket with a glowing 'UZCOMBINATOR' logo on the chest, standing in a neon-lit 
  futuristic city, golden hour lighting, hyper-detailed."
*/
function BeforeAfterSlider({ t }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef(null);

  // ============================================
  // LOGIC FIX: Perfect Clamping (0-100)
  // ============================================
  const updateSliderPosition = (clientX) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    // Clamp between 0 and rect.width, then convert to percentage (0-100)
    const clampedX = Math.max(0, Math.min(x, rect.width));
    const percent = Math.max(0, Math.min((clampedX / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  // ============================================
  // MOUSE EVENTS (Desktop)
  // ============================================
  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);
  const handleMouseMove = (e) => {
    if (!isDragging) return;
    updateSliderPosition(e.clientX);
  };

  // ============================================
  // TOUCH EVENTS (Mobile - iPhone/Android)
  // ============================================
  const handleTouchStart = () => setIsDragging(true);
  const handleTouchEnd = () => setIsDragging(false);
  const handleTouchMove = (e) => {
    if (!isDragging || !e.touches[0]) return;
    updateSliderPosition(e.touches[0].clientX);
  };

  return (
    <div
      ref={sliderRef}
      className="slider-container"
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchMove={handleTouchMove}
    >
      {/* BEFORE Image - User uploaded regular photo */}
      <img
        src="/before.jpg"
        alt="Before"
        className="slider-image"
      />

      {/* ============================================
          FACE SAFETY FIX: BEFORE Label - TOP-RIGHT
          ============================================ */}
      <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full pointer-events-none">
        <div className="text-xs font-bold text-white uppercase tracking-wider">{t.hero.beforeLabel}</div>
      </div>

      {/* AFTER Image - Overlay */}
      <div
        className="slider-overlay"
        style={{ width: `${100 - sliderPosition}%` }}
      >
        <img
          src="/after.jpg"
          alt="After"
          className="slider-image"
          style={{ width: `${(100 / (100 - sliderPosition)) * 100}%` }}
        />
      </div>

      {/* ============================================
          FACE SAFETY FIX: AFTER Label - BOTTOM-LEFT
          ============================================ */}
      <div className="absolute bottom-4 left-4 bg-electric-cyan/90 backdrop-blur-md border border-white/20 px-4 py-2 rounded-lg max-w-md pointer-events-none">
        <div className="text-sm font-bold text-space-navy">{t.hero.afterLabel}</div>
        <div className="text-xs text-space-navy/80 mt-1">{t.hero.afterDesc}</div>
      </div>

      {/* Slider Handle with Directional Guides */}
      <div
        className="slider-handle"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Left Arrow Guide - Animated */}
        {!isDragging && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: [0.5, 1, 0.5], x: [-15, -20, -15] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-full mr-4 pointer-events-none"
          >
            <ArrowLeft className="w-6 h-6 text-electric-cyan drop-shadow-lg" />
          </motion.div>
        )}

        {/* Handle Icon */}
        <div className="flex gap-1">
          <ArrowLeft className="w-4 h-4 text-white" />
          <ArrowRight className="w-4 h-4 text-white" />
        </div>

        {/* Right Arrow Guide - Animated */}
        {!isDragging && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: [0.5, 1, 0.5], x: [15, 20, 15] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-full ml-4 pointer-events-none"
          >
            <ArrowRight className="w-6 h-6 text-electric-cyan drop-shadow-lg" />
          </motion.div>
        )}
      </div>
    </div>
  );
}

// ============================================
// FOMO BAR COMPONENT
// ============================================
function FomoBar({ text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="bg-gradient-to-r from-sunset-orange/20 to-electric-cyan/20 border-l-4 border-sunset-orange px-6 py-4 mb-8"
    >
      <p className="text-center text-white font-medium">{text}</p>
    </motion.div>
  );
}

// ============================================
// HERO SECTION
// ============================================
function Hero({ t }) {
  return (
    <>
      {/* FOMO Bar */}
      <div className="pt-20">
        <FomoBar text={t.fomoBar} />
      </div>

      <section id="home" className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              {t.hero.title}
            </h1>
            <p className="text-xl text-white/70 mb-8 leading-relaxed">
              {t.hero.subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <a href="https://smartaistudio-ai-frontend.vercel.app/" target="_blank" rel="noopener noreferrer">
                <button className="neon-button flex items-center gap-2">
                  <Rocket className="w-5 h-5" />
                  {t.hero.ctaPrimary}
                </button>
              </a>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              {t.stats.map((stat, index) => (
                <div key={index}>
                  <div className={`text-3xl font-bold ${index % 2 === 0 ? 'glow-orange' : 'glow-text'}`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/60">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Before/After Slider */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center"
          >
            <BeforeAfterSlider t={t} />
          </motion.div>
        </div>
      </section>
    </>
  );
}

// ============================================
// STRATEGIC PARTNERS COMPONENT
// ============================================
function StrategicPartners({ t }) {
  return (
    <section id="partners" className="py-16 border-y border-white/5 bg-white/[0.02]">
      <div className="container mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-electric-cyan/60 font-mono text-xs uppercase tracking-[0.3em] font-bold mb-12"
        >
          Strategic Partner
        </motion.p>

        {/* UzCombinator Logo */}
        <div className="flex justify-center items-center">

          {/* 1. UZCOMBINATOR */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="group relative transition-transform hover:scale-105 duration-300"
          >
            <div className="absolute -inset-4 bg-electric-cyan/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            <img
              src="/logos/uzcombinator.png"
              alt="UzCombinator"
              className="h-20 md:h-24 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}

// ============================================
// VALUE PROPOSITION CARDS (4-STEP ROI LOOP)
// ============================================
function ValueProp({ t }) {
  const icons = [
    <Zap className="w-10 h-10 text-electric-cyan" />,
    <Gift className="w-10 h-10 text-sunset-orange" />,
    <TrendingUp className="w-10 h-10 text-electric-cyan" />,
    <Radar className="w-10 h-10 text-sunset-orange" />
  ];

  return (
    <section id="features" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-orange">
            {t.roiLoop.title}
          </h2>
          <p className="text-xl text-white/60 max-w-3xl mx-auto">
            Platformangizni viral marketing mashinasiga aylantiring
          </p>
        </motion.div>

        {/* 4-Card Floating Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.roiLoop.steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              animate={{ y: [0, -8, 0] }}
              whileHover={{ scale: 1.05 }}
              className="relative p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-electric-cyan/50 group transition-all"
              style={{
                animation: `float 4s ease-in-out infinite`,
                animationDelay: `${index * 0.5}s`
              }}
            >
              {/* Icon - Top Right Corner */}
              <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-100 transition-opacity">
                {icons[index]}
              </div>

              {/* Step Badge */}
              <div className="inline-block px-4 py-1 mb-4 rounded-full bg-electric-cyan/10 border border-electric-cyan/30 text-electric-cyan text-xs font-bold uppercase">
                Step {index + 1}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold mb-3 text-white">{step.title}</h3>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// FOOTER COMPONENT
// ============================================
function Footer({ t }) {
  return (
    <footer className="py-12 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Tagline */}
          <div className="flex items-center gap-3">
            <img
              src="/logo-icon.png"
              alt="Smart AI Studio Icon"
              className="w-10 h-10 object-contain drop-shadow-lg"
            />
            <div>
              <div className="text-xl font-bold">Smart AI Studio</div>
              <div className="text-sm text-white/60">{t.footer.tagline}</div>
            </div>
          </div>

          {/* Trust Markers */}
          <div className="flex items-center gap-6 text-sm text-white/60">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4" />
              <span>Global Reach</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>B2B Trusted</span>
            </div>
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              <span>Enterprise Ready</span>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-12 text-center">
          <p className="text-2xl font-bold text-white mb-4">{t.footer.cta}</p>
          <a href="https://smartaistudio-ai-frontend.vercel.app/" target="_blank" rel="noopener noreferrer">
            <button className="neon-button">
              Get Started
            </button>
          </a>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-white/10 text-center text-sm text-white/40">
          © 2025 Smart AI Studio. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}

// ============================================
// MAIN APP COMPONENT
// ============================================
function App() {
  const [language, setLanguage] = useState('uz'); // Default: Uzbek
  const t = translations[language];

  return (
    <div className="min-h-screen bg-space-navy text-white">
      {/* Navigation (includes Language Switcher) */}
      <Navigation t={t} language={language} setLanguage={setLanguage} />

      {/* Hero Section */}
      <Hero t={t} />

      {/* Strategic Partners */}
      <StrategicPartners t={t} />

      {/* Value Proposition */}
      <ValueProp t={t} />

      {/* Footer */}
      <Footer t={t} />
    </div>
  );
}

export default App;
