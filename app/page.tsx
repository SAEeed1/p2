'use client';

import { translations, Language } from '@/data/translations';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'motion/react';
import { Globe2, Quote, Send, ArrowRight, Share2, MessageCircle, Twitter, Instagram } from 'lucide-react';
import Image from 'next/image';

const MINAB_DATE = new Date('2026-02-28');
const INITIAL_SIGNATURES = 487291;

export default function CampaignPage() {
  const [lang, setLang] = useState<Language>('en');
  const t = translations[lang];
  const isRTL = lang === 'ar';
  
  const [signatures, setSignatures] = useState(INITIAL_SIGNATURES);
  const [hasSigned, setHasSigned] = useState(false);
  const [isSigning, setIsSigning] = useState(false);

  // Counter animation effect
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time signatures coming in at varying speeds
      const randomIncrement = Math.floor(Math.random() * 3) + (Math.random() > 0.8 ? 5 : 0);
      setSignatures(prev => prev + randomIncrement);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const handleSign = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSigning(true);
    
    // Get form data
    const formData = new FormData(e.target as HTMLFormElement);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const country = formData.get('country') as string;
    
    // Simulate sending email based on selected language
    setTimeout(() => {
      // In a real application, you would call an API endpoint here
      // to send the email using a service like SendGrid, Resend, etc.
      console.log(`Sending confirmation email to ${email} in language: ${lang}`);
      console.log(`Email content for ${name} from ${country}`);
      
      setIsSigning(false);
      setHasSigned(true);
      setSignatures(prev => prev + 1);
    }, 1500);
  };

  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 500], [1, 0.4]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.05]);

  return (
    <div className={`min-h-screen selection:bg-emerald-500/30 selection:text-emerald-50 ${isRTL ? 'dir-rtl' : 'dir-ltr'} bg-[#0a0a0a]`}>
      {/* Background Image Setup */}
      <div className="fixed inset-0 w-full h-full z-0 overflow-hidden">
        <motion.div style={{ scale, opacity }} className="absolute inset-0 w-full h-full">
           <Image 
            src="/bg-memorial.jpg" // Upload your image to the public folder and name it 'bg-memorial.jpg'
            alt="School aftermath"
            fill
            className="object-cover object-center"
            priority
            referrerPolicy="no-referrer"
            unoptimized
          />
        </motion.div>
        {/* Solemn Custom Overlay - Charcoal to Black gradient with emerald tint */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0c0d10]/95 via-[#08080a]/90 to-emerald-950/80 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Transparent Navigation/Header */}
      <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between p-4 md:p-6 bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
        
        {/* Left Side: I Stand With Iran */}
        <div className="flex items-center pointer-events-auto">
          <span className="text-emerald-500 text-xs md:text-sm font-semibold tracking-wide flex items-center gap-1.5 uppercase">
            I stand with Iran 🇮🇷
          </span>
        </div>

        {/* Right Side: Palestine Slogan & Lang Switcher */}
        <div className="flex items-center gap-3 md:gap-6 pointer-events-auto flex-wrap justify-end">
          <span className="text-white/90 text-xs md:text-sm font-medium flex items-center gap-1.5" dir={isRTL ? 'rtl' : 'ltr'}>
            {t.palestine_slogan} 🇵🇸
          </span>
          
          <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-full px-2 py-1 flex items-center gap-1">
            <Globe2 className="w-4 h-4 text-white/70 ml-2" />
            <select 
              value={lang} 
              onChange={(e) => setLang(e.target.value as Language)}
              className="bg-transparent text-sm text-white/90 focus:outline-none focus:ring-0 appearance-none py-1 pr-6 pl-2 cursor-pointer font-medium"
              style={{ textAlignLast: isRTL ? 'right' : 'left' }}
            >
              <option value="en" className="text-black">EN - English</option>
              <option value="ar" className="text-black">AR - العربية</option>
              <option value="zh" className="text-black">ZH - 中文</option>
              <option value="fr" className="text-black">FR - Français</option>
              <option value="es" className="text-black">ES - Español</option>
              <option value="pt" className="text-black">PT - Português</option>
            </select>
          </div>
        </div>
      </nav>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-32 pb-12 md:pb-24">
        
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs md:text-sm font-medium mb-6 uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            {t.subtitle}
          </div>
          <h1 className="text-5xl md:text-7xl font-sans font-bold text-white tracking-tight mb-6 leading-tight" dir={isRTL ? 'rtl' : 'ltr'}>
            {t.title}
          </h1>
          <p className="text-xl md:text-2xl text-emerald-50/70 max-w-2xl mx-auto font-light" dir={isRTL ? 'rtl' : 'ltr'}>
            {t.slogan}
          </p>
        </motion.div>

        {/* Central Glassmorphism Container */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          className="bg-[#121214]/60 backdrop-blur-2xl border border-white/5 rounded-3xl p-6 md:p-12 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle flare effect */}
          <div className="absolute top-0 right-0 -m-32 w-64 h-64 bg-emerald-500/20 blur-[100px] rounded-full pointer-events-none"></div>

          <div className="space-y-8 md:space-y-12">
            
            {/* Manifesto Copy */}
            <div className={`prose prose-invert max-w-none ${isRTL ? 'text-right' : 'text-left'}`}>
              <p className="text-lg md:text-xl text-white/90 leading-relaxed font-light mb-6">
                <span className="font-semibold text-emerald-400">
                  {lang === 'ar' ? '28 فبراير 2026' : (lang === 'zh' ? '2026年2月28日' : 'February 28, 2026')} 
                </span>
                 — {t.manifesto_p1.replace('On February 28, 2026,', '').replace('2026年2月28日，', '').replace('في 28 فبراير 2026،', '')}
              </p>
              
              <div className="flex items-stretch gap-4 my-8 p-6 bg-black/40 rounded-xl border-l-4 border-emerald-500">
                 <Quote className="w-8 h-8 text-emerald-500/50 shrink-0 mt-1" />
                 <p className="text-lg md:text-xl text-white/90 leading-relaxed font-light italic mb-0">
                  {t.manifesto_p2}
                 </p>
              </div>
            </div>

            <hr className="border-white/10" />

            {/* Signature Form & Counter Grid */}
            <div className="grid md:grid-cols-5 gap-12 items-start">
              
              {/* Form Section */}
              <div className="md:col-span-3">
                <h3 className={`text-2xl font-semibold text-white mb-6 ${isRTL ? 'text-right' : 'text-left'}`}>
                  {t.sign_title}
                </h3>
                
                <AnimatePresence mode="wait">
                  {!hasSigned ? (
                    <motion.form 
                      key="sign-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      onSubmit={handleSign} 
                      className={`space-y-4 ${isRTL ? 'text-right' : 'text-left'}`}
                      dir={isRTL ? 'rtl' : 'ltr'}
                    >
                      <div className="space-y-1">
                        <label className="text-sm font-medium text-white/60">{t.name_label}</label>
                        <input required type="text" name="name" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-colors" />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-sm font-medium text-white/60">{t.email_label}</label>
                          <input required type="email" name="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-colors" />
                        </div>
                        <div className="space-y-1">
                          <label className="text-sm font-medium text-white/60">{t.country_label}</label>
                          <select required name="country" className="w-full bg-[#1c1c1f] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-colors appearance-none">
                            <option value="">Select Country</option>
                            <option value="ir">Iran</option>
                            <option value="us">United States</option>
                            <option value="uk">United Kingdom</option>
                            <option value="ca">Canada</option>
                            <option value="au">Australia</option>
                            <option value="fr">France</option>
                            <option value="de">Germany</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </div>
                      <button 
                        type="submit" 
                        disabled={isSigning}
                        className="w-full mt-4 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-4 rounded-lg flex items-center justify-center gap-2 transition-all disabled:opacity-70"
                      >
                        {isSigning ? t.signing : t.sign_button}
                        {!isSigning && <Send className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />}
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div 
                      key="success-message"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-8 text-center flex flex-col items-center justify-center space-y-4"
                    >
                      <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mb-2">
                        <motion.div 
                           initial={{ scale: 0 }}
                           animate={{ scale: 1 }}
                           transition={{ type: "spring", delay: 0.1 }}
                        >
                          <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                        </motion.div>
                      </div>
                      <h4 className="text-xl font-medium text-emerald-300">{t.signed}</h4>
                      <p className="text-white/60 text-sm">{t.email_sent}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Side Stats & Shares */}
              <div className="md:col-span-2 space-y-8">
                {/* Counter */}
                <div className="bg-white/5 rounded-2xl p-6 border border-white/5 text-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
                  <div className="text-sm font-medium text-white/50 uppercase tracking-widest mb-2">{t.live_counter}</div>
                  <div className="flex items-center justify-center gap-1 text-5xl md:text-6xl font-sans font-bold text-white tracking-tighter" style={{ fontVariantNumeric: 'tabular-nums' }}>
                    {signatures.toLocaleString()}
                  </div>
                  <svg className="mt-4 w-full h-8 px-2" viewBox="0 0 100 20" preserveAspectRatio="none">
                    <motion.path 
                       initial={{ pathLength: 0, opacity: 0 }}
                       animate={{ pathLength: 1, opacity: 1 }}
                       transition={{ duration: 2, ease: "easeInOut" }}
                       d="M0 15 Q 15 5, 30 15 T 60 15 T 100 10" 
                       fill="none" 
                       stroke="currentColor" 
                       strokeWidth="2" 
                       className="text-emerald-500/30"
                    />
                     <motion.path 
                       initial={{ pathLength: 0, opacity: 0 }}
                       animate={{ pathLength: 1, opacity: 1 }}
                       transition={{ duration: 2.2, ease: "easeInOut", delay: 0.1 }}
                       d="M0 15 Q 15 5, 30 15 T 60 15 T 100 10" 
                       fill="none" 
                       stroke="currentColor" 
                       strokeWidth="1" 
                       strokeDasharray="2 4"
                       className="text-emerald-400"
                    />
                  </svg>
                </div>

                {/* Social Sharing */}
                <div className="space-y-4">
                  <div className="text-sm font-medium text-white/50 text-center uppercase tracking-widest">{t.share}</div>
                  <div className="grid grid-cols-3 gap-3">
                    <button className="flex flex-col items-center justify-center gap-2 py-4 bg-white/5 hover:bg-white/10 rounded-xl transition-colors border border-white/5 group">
                      <Twitter className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
                      <span className="text-xs text-white/50 group-hover:text-white/70 transition-colors">X</span>
                    </button>
                    <button className="flex flex-col items-center justify-center gap-2 py-4 bg-white/5 hover:bg-[#25D366]/20 rounded-xl transition-colors border border-white/5 group">
                      <MessageCircle className="w-5 h-5 text-white/70 group-hover:text-[#25D366] transition-colors" />
                      <span className="text-xs text-white/50 group-hover:text-[#25D366] transition-colors">WhatsApp</span>
                    </button>
                    <button className="flex flex-col items-center justify-center gap-2 py-4 bg-white/5 hover:bg-[#E1306C]/20 rounded-xl transition-colors border border-white/5 group">
                      <Instagram className="w-5 h-5 text-white/70 group-hover:text-[#E1306C] transition-colors" />
                      <span className="text-xs text-white/50 group-hover:text-[#E1306C] transition-colors">Instagram</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </motion.div>

        {/* Footer */}
        <div className="mt-12 text-center text-white/40 text-sm">
          <p>© 2026 I Stand With Iran Campaign.</p>
        </div>
      </div>
    </div>
  );
}
