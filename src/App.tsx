/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  ArrowRight, 
  Instagram, 
  Zap, 
  Droplets, 
  MapPin, 
  ChevronRight,
  Play,
  Heart
} from 'lucide-react';

// --- Types ---
interface Flavor {
  id: string;
  name: string;
  description: string;
  color: string;
  accent: string;
  image: string;
  personality: string;
}

const flavors: Flavor[] = [
  {
    id: 'citrus',
    name: 'Citrus Rush',
    description: 'A lightning strike of pure lime and lemon zest.',
    color: 'bg-zon-yellow',
    accent: 'text-zon-yellow',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=2070&auto=format&fit=crop',
    personality: 'Energetic & Wild'
  },
  {
    id: 'cherry',
    name: 'Cherry Blast',
    description: 'Deep black cherry with a volcanic pop of flavor.',
    color: 'bg-zon-pink',
    accent: 'text-zon-pink',
    image: 'https://images.unsplash.com/photo-1543253687-c931c8e01820?q=80&w=1965&auto=format&fit=crop',
    personality: 'Bold & Mysterious'
  },
  {
    id: 'orange',
    name: 'Orange Drift',
    description: 'Smooth citrus waves meet a sunset in a bottle.',
    color: 'bg-zon-orange',
    accent: 'text-zon-orange',
    image: 'https://images.unsplash.com/photo-1622501066744-12933758b29f?q=80&w=2070&auto=format&fit=crop',
    personality: 'Smooth & Vibrant'
  },
  {
    id: 'ice',
    name: 'Ice Lemon',
    description: 'The ultimate arctic chill with a razor-sharp bite.',
    color: 'bg-white',
    accent: 'text-white',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1974&auto=format&fit=crop',
    personality: 'Pure & Cold'
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'py-4 glass' : 'py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl font-black tracking-tighter text-zon-yellow italic"
        >
          ZON.
        </motion.div>
        
        <div className="hidden md:flex space-x-12 items-center">
          {['Flavors', 'About', 'Vibe', 'Stores'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-[10px] font-bold uppercase tracking-[0.2em] hover:text-zon-yellow transition-colors">
              {item}
            </a>
          ))}
          <div className="text-[10px] font-bold uppercase border border-white/20 px-4 py-2 rounded-full hidden lg:block">
            CZECH ICON SINCE 1879
          </div>
        </div>

        <button className="md:hidden" onClick={() => setMobileMenuOpen(true)}>
          <Menu className="w-6 h-6" />
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            className="fixed inset-0 bg-zon-black z-[60] flex flex-col items-center justify-center space-y-8"
          >
            <button className="absolute top-8 right-8" onClick={() => setMobileMenuOpen(false)}>
              <X className="w-8 h-8" />
            </button>
            {['Flavors', 'About', 'Vibe', 'Stores'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-4xl font-display tracking-tight text-white hover:text-zon-yellow"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video/Image Placeholder */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zon-black z-10" />
        <img 
          src="https://images.unsplash.com/photo-1547517023-7ca0c162f816?q=80&w=2070&auto=format&fit=crop" 
          alt="Abstract Liquid" 
          className="w-full h-full object-cover opacity-40 scale-110"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="container mx-auto px-6 relative z-20 flex flex-col md:flex-row items-center justify-between h-full pt-20">
        <div className="w-full md:w-1/2 flex flex-col justify-center items-start text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="h-[1px] w-12 bg-zon-yellow"></span>
              <span className="text-zon-yellow font-bold text-xs tracking-widest uppercase">Now Trending: Ice Lemon</span>
            </div>
            <h1 className="heading-huge mb-8">
              Citrus<br />
              <span className="text-zon-yellow text-glow">Rush</span>
            </h1>
            <p className="max-w-md text-gray-400 text-lg leading-relaxed mb-10">
              More than just a drink. A legacy of refreshment reimagined for the digital age. Sharp, bold, and unapologetically Czech.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col md:flex-row gap-6 w-full md:w-auto"
          >
            <button className="bg-zon-yellow text-zon-black px-10 py-5 rounded-full font-black uppercase text-sm hover:scale-105 transition-transform">
              Explore Flavors
            </button>
            <button className="border border-white/30 backdrop-blur-md px-10 py-5 rounded-full font-black uppercase text-sm hover:bg-white/10 transition-colors">
              Find Store
            </button>
          </motion.div>
        </div>

        <div className="w-full md:w-1/2 relative flex items-center justify-center h-[500px] md:h-auto">
          <div className="absolute w-[400px] h-[600px] bg-gradient-to-t from-zon-yellow/20 to-transparent blur-3xl opacity-50"></div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="w-[280px] h-[500px] bg-gradient-to-b from-[#151515] to-[#050505] rounded-[60px] border border-white/10 shadow-2xl relative flex flex-col items-center justify-center p-8 overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_50%_30%,_#EAFF00_0%,_transparent_70%)]"></div>
            <div className="text-[120px] font-black text-white/5 absolute -right-10 top-20 select-none">ZON</div>
            <div className="w-[1px] bg-zon-yellow h-32 absolute left-6 top-1/2 -translate-y-1/2"></div>
            
            <div className="text-center z-10">
              <div className="text-zon-yellow font-black text-6xl mb-2 italic leading-none">CITRUS</div>
              <div className="text-white font-bold text-lg tracking-[0.3em] uppercase">LEMON LIME</div>
            </div>

            <div className="mt-12 space-y-4 w-full px-6 z-10">
              <div className="h-[2px] bg-white/10 w-full rounded-full">
                <div className="h-full bg-zon-yellow w-3/4 rounded-full"></div>
              </div>
              <div className="flex justify-between text-[10px] font-black tracking-widest uppercase opacity-50">
                <span>Energy Level</span>
                <span>High</span>
              </div>
            </div>
          </motion.div>

          <div className="absolute -bottom-10 right-0 p-10 text-right hidden xl:block">
            <div className="text-6xl font-black mb-1 italic tracking-tighter">01/08</div>
            <div className="text-[10px] font-bold tracking-widest uppercase opacity-40">Seasonal Collection</div>
          </div>
        </div>
      </div>

      {/* Floating Can Mock (Animated) */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ 
          repeat: Infinity, 
          duration: 6, 
          ease: "easeInOut" 
        }}
        className="absolute -bottom-20 -right-20 w-[600px] h-[600px] opacity-20 pointer-events-none md:block hidden"
      >
        <div className="w-full h-full bg-zon-yellow rounded-full blur-[120px] mix-blend-screen" />
      </motion.div>
    </section>
  );
};

const ProductShowcase = () => {
  return (
    <section id="flavors" className="py-24 bg-zon-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div className="max-w-2xl">
            <h2 className="heading-huge mb-6">CHOOSE YOUR <br /><span className="text-zon-yellow">ENERGY</span></h2>
            <p className="text-gray-400 text-lg">Discover the iconic Czech sodas, from classic syrups to the legendary Citrus Rush.</p>
          </div>
          <motion.button 
            whileHover={{ x: 5 }}
            className="flex items-center gap-2 text-zon-yellow font-black uppercase tracking-widest text-[10px] mt-8 md:mt-0"
          >
            All 12 Flavors <ChevronRight className="w-4 h-4" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {flavors.map((flavor, idx) => (
            <motion.div
              key={flavor.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative cursor-pointer"
            >
              <div className="aspect-[3/4] rounded-[2rem] overflow-hidden bg-gray-900 border border-white/5 transition-all duration-500 group-hover:scale-[0.98] group-hover:border-white/20">
                <img 
                  src={flavor.image} 
                  alt={flavor.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                
                <div className="absolute bottom-8 left-8 right-8">
                  <p className={`text-[10px] font-black uppercase tracking-widest mb-2 ${flavor.accent}`}>{flavor.personality}</p>
                  <h3 className="text-3xl font-display mb-4">{flavor.name}</h3>
                  <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-300">
                    Discover <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div className={`absolute inset-0 -z-10 blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-full ${flavor.color}`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ExperienceQuiz = () => {
  const [step, setStep] = useState(0);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const moods = [
    { id: 'hype', label: 'Festival Hype', icon: <Zap /> },
    { id: 'chill', label: 'Late Night Chill', icon: <Droplets /> },
    { id: 'focus', label: 'Gaming Focus', icon: <Play /> },
    { id: 'wild', label: 'Afternoon Wild', icon: <Heart /> }
  ];

  return (
    <section className="py-32 bg-zon-yellow overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="bg-zon-black rounded-[4rem] min-h-[600px] relative overflow-hidden flex flex-col items-center justify-center text-center p-12">
          {/* Animated Background Orbs */}
          <motion.div 
            animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute -top-20 -left-20 w-80 h-80 bg-zon-yellow/20 rounded-full blur-[100px]" 
          />
          <motion.div 
            animate={{ scale: [1.2, 1, 1.2], rotate: [0, -90, 0] }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute -bottom-20 -right-20 w-80 h-80 bg-zon-pink/20 rounded-full blur-[100px]" 
          />

          <div className="relative z-10 max-w-2xl w-full">
            <h2 className="heading-huge mb-6 text-white text-[80px] md:text-[100px]">FIND YOUR <br />VIBE</h2>
            <p className="text-gray-400 mb-12">Feeling wild or wired? Tell us your mood, we'll give you the flavor.</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {moods.map((mood) => (
                <button
                  key={mood.id}
                  onClick={() => setSelectedMood(mood.id)}
                  className={`p-6 rounded-[2rem] border transition-all duration-300 flex flex-col items-center gap-4 ${
                    selectedMood === mood.id 
                    ? 'border-zon-yellow bg-zon-yellow text-zon-black' 
                    : 'border-white/10 hover:border-white/30 text-white bg-white/5'
                  }`}
                >
                  {mood.icon}
                  <span className="text-[10px] font-black uppercase tracking-widest">{mood.label}</span>
                </button>
              ))}
            </div>

            <AnimatePresence>
              {selectedMood && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-12 p-8 glass rounded-[2rem] border-zon-yellow/30"
                >
                  <p className="text-zon-yellow text-xs font-black uppercase tracking-[0.2em] mb-4">Recommended for you</p>
                  <h4 className="text-4xl font-display mb-4">
                    {selectedMood === 'hype' ? 'CITRUS RUSH' : selectedMood === 'chill' ? 'ORANGE DRIFT' : selectedMood === 'focus' ? 'ICE LEMON' : 'CHERRY BLAST'}
                  </h4>
                  <button className="bg-white text-zon-black px-8 py-3 rounded-full text-xs font-black uppercase tracking-tighter">
                    Grab One
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

const SocialSection = () => {
  return (
    <section className="py-24 bg-zon-black border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-display">THE STREETS ARE <span className="text-zon-pink">TALKING</span></h2>
          <div className="flex items-center gap-4">
             <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Follow @ZONSODA</span>
             <Instagram className="w-5 h-5" />
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {[1,2,3,4,5,6].map((i) => (
            <div key={i} className="aspect-square bg-gray-900 overflow-hidden relative group">
              <img 
                src={`https://picsum.photos/seed/zon${i}/600/600`} 
                alt="Lifestyle" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-zon-pink/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="text-white w-8 h-8" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const StorySection = () => {
  return (
    <section id="about" className="py-32 bg-white text-zon-black overflow-hidden relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-20 items-center">
          <div className="flex-1 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="aspect-square rounded-[3rem] overflow-hidden bg-gray-200"
            >
              <img 
                src="https://images.unsplash.com/photo-1551613511-0d631707018c?q=80&w=2069&auto=format&fit=crop" 
                alt="Heritage" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            {/* Absolute floating element */}
            <motion.div 
               animate={{ y: [0, 20, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute -bottom-10 -right-10 bg-zon-yellow p-8 rounded-[2rem] shadow-2xl"
            >
              <p className="text-4xl font-display leading-none">EST.<br/>1879</p>
            </motion.div>
          </div>

          <div className="flex-1">
            <h2 className="text-6xl md:text-8xl font-display mb-10 leading-[0.9]">CZECH ICON <br/> <span className="text-zon-orange">SINCE FOREVER</span></h2>
            <p className="text-xl font-light leading-relaxed mb-8">
              We didn't just start yesterday. ZON is the pulse of Znojmo, a tradition that survived empires and defined generations. 
            </p>
            <div className="grid grid-cols-2 gap-8 text-center">
              <div className="p-8 border border-zon-black/10 rounded-3xl">
                <p className="text-4xl font-display mb-2">140+</p>
                <p className="text-[10px] font-black uppercase tracking-widest opacity-50">Years of History</p>
              </div>
              <div className="p-8 border border-zon-black/10 rounded-3xl">
                <p className="text-4xl font-display mb-2">12M+</p>
                <p className="text-[10px] font-black uppercase tracking-widest opacity-50">Bottles Yearly</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const LifestyleSection = () => {
  return (
    <section id="vibe" className="relative h-[80vh] flex items-center justify-center overflow-hidden group">
      <div className="absolute inset-0 z-0">
        <motion.div
           style={{ scale: 1.1 }}
           whileInView={{ scale: 1 }}
           transition={{ duration: 2 }}
           className="w-full h-full"
        >
          <img 
            src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=2070&auto=format&fit=crop" 
            alt="Festival" 
            className="w-full h-full object-cover brightness-50 grayscale group-hover:grayscale-0 transition-all duration-1000"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <h2 className="text-7xl md:text-[10rem] font-display text-white tracking-tight drop-shadow-2xl">
          MOVE WITH <span className="text-zon-yellow italic">FLOW</span>
        </h2>
        <motion.button 
          whileHover={{ scale: 1.1 }}
          className="mt-12 w-20 h-20 rounded-full glass flex items-center justify-center mx-auto"
        >
          <Play className="w-8 h-8 fill-white ml-1" />
        </motion.button>
      </div>
    </section>
  );
};

const StoreLocator = () => {
  return (
    <section id="stores" className="py-32 bg-zon-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16">
          <div className="w-full md:w-1/3">
             <h2 className="text-6xl font-display mb-8">LOCATE <br/><span className="text-zon-yellow">THE DRIP</span></h2>
             <p className="text-gray-400 mb-12 italic">Find ZON in over 2,000 locations across the Czech Republic.</p>
             
             <div className="space-y-4">
                {['Prague', 'Brno', 'Ostrava', 'Znojmo Central'].map((city) => (
                  <div key={city} className="flex justify-between items-center p-6 glass rounded-2xl hover:bg-white/5 cursor-pointer group">
                    <span className="font-bold">{city}</span>
                    <ArrowRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>
                ))}
             </div>
          </div>
          
          <div className="w-full md:w-2/3 h-[600px] bg-gray-900 rounded-[3rem] relative overflow-hidden ring-1 ring-white/10">
            {/* Map Placeholder UI */}
             <div className="absolute inset-0 bg-[#111] opacity-50" />
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="w-4 h-4 bg-zon-yellow rounded-full animate-ping absolute" />
                  <div className="w-4 h-4 bg-zon-yellow rounded-full relative z-10 shadow-[0_0_20px_rgba(239,255,0,0.8)]" />
                </div>
             </div>
             <div className="absolute bottom-10 left-10 glass p-6 rounded-2xl max-w-xs">
                <h4 className="font-black text-xs uppercase mb-2">Nearest: Znojmo Central</h4>
                <p className="text-xs text-gray-400 leading-relaxed">Vídeňská třída 699/11, <br/>669 02 Znojmo</p>
                <button className="mt-4 text-zon-yellow text-[10px] font-black uppercase tracking-widest">Get Directions</button>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-zon-black pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
          <div className="col-span-1 md:col-span-2">
            <div className="text-4xl font-display tracking-wider text-zon-yellow mb-8">ZON.CZ</div>
            <p className="max-w-md text-gray-400 font-light leading-relaxed">
              Znojemská osvěžující nápojová legenda. Hand-crafted in Znojmo since 1879. Now powering the next generation of Czech street culture.
            </p>
          </div>
          <div>
            <h5 className="text-[10px] font-black uppercase tracking-widest text-white mb-6">Quick Links</h5>
            <div className="flex flex-col space-y-4 text-sm text-gray-500">
              <a href="#" className="hover:text-zon-yellow transition-colors">Our History</a>
              <a href="#" className="hover:text-zon-yellow transition-colors">Distributor Portal</a>
              <a href="#" className="hover:text-zon-yellow transition-colors">Environmental Impact</a>
              <a href="#" className="hover:text-zon-yellow transition-colors">Press Kit</a>
            </div>
          </div>
          <div>
            <h5 className="text-[10px] font-black uppercase tracking-widest text-white mb-6">Legal</h5>
            <div className="flex flex-col space-y-4 text-sm text-gray-500">
              <a href="#" className="hover:text-zon-yellow transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-zon-yellow transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-zon-yellow transition-colors">Cookie Settings</a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/10 mt-12">
          <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-4 md:mb-0">© 2026 ZON S.R.O. REIMAGINED BY AI STUDIO</p>
          <div className="flex gap-8">
            <MapPin className="w-5 h-5 text-gray-500 hover:text-white cursor-pointer transition-colors" />
            <Instagram className="w-5 h-5 text-gray-500 hover:text-white cursor-pointer transition-colors" />
            <Zap className="w-5 h-5 text-gray-500 hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-zon-black text-white selection:bg-zon-yellow selection:text-zon-black relative overflow-hidden">
      <Navbar />
      <Hero />
      <StorySection />
      <ProductShowcase />
      <LifestyleSection />
      <ExperienceQuiz />
      <SocialSection />
      <StoreLocator />
      <Footer />

      {/* Global Grain/Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[100] mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>

      {/* Background Decorative Elements */}
      <div className="fixed top-[-10%] right-[-5%] w-[600px] h-[600px] bg-zon-yellow/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-zon-orange/5 rounded-full blur-[100px] pointer-events-none z-0"></div>
    </div>
  );
}
