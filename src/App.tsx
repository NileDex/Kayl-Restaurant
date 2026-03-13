/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Phone, 
  Instagram, 
  Clock, 
  Star, 
  ChevronRight, 
  Menu as MenuIcon, 
  X, 
  Utensils, 
  Coffee, 
  Wine, 
  Wind,
  MessageCircle,
  Mail,
  ArrowRight
} from 'lucide-react';

// --- Types ---
interface MenuItem {
  name: string;
  image: string;
  category: string;
}

interface Review {
  author: string;
  rating: number;
  comment: string;
  date: string;
}

// --- Data ---
const MENU_HIGHLIGHTS: MenuItem[] = [
  { name: "Kaly Chocolate Fondant", image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAweq2lC55YVt6_gOQUjmrRBcHTLse5lv8vTnBw4KSD8hJ-vaPjJTYDyuKelVrc2tAZTkrz6wa9GkFd1CbWXUFttnYrdlhq0_uOC3v57DoUhyRBFm_YZkhnihv5PuMkFcZIDG6BCKP=w400", category: "Dessert" },
  { name: "Strawberry and Rose Cheese Cake", image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAweqBnYtXDkoLjQIdK9o9QuFFnemgjU4u4A4pVV2VByt0Se1UCtd3sx-Z5J39UFAxAUMklbAGYGPM4Rs7ITaJUEfd4n92hwnK4oFhC8tk-b8aXBHnbgsiFNKm3zgL49XI4pSuEDcj=w400", category: "Dessert" },
  { name: "Passion Fruit Drink", image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAweqEEsCLE75gq3GfgPlLlUBF5rKg6FceDWRTimB5q5-HUybuHbCG6omur1Fy4LEX-DD2uBTA-1f1_3e20AA7If2Q6z_V1su6LargfJi6tF93s25g7uAPULeBktqEREMkdlb73Qn9xw=w400", category: "Cocktail" },
  { name: "Chicken Pesto Pasta", image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAweqjKYLNq0-C5NuEor91N7Fi83CW8z2Z9qr55hwVnA5YsI-879PmaB1F8apaju2t4g5UAgoNuRdyQzlsDVZNH-AVXZPE8L1z96U_RQkJVIWLlfxMuJ20lgQkDDeq5ukt5bE7g1Wl=w400", category: "Main" },
  { name: "Tomahawk Steak", image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAweosOlF2oHgKg1OJzyr-g0TxLzavp4E2W_xxpcLsVkhfLJPL5zY8xsbH694tjQDxKwBTiusI8nKgAvL2Fb-Yj0x_2S6csp1q3DpYZWoDa9rWhGH9Mk6RyoP1SaHY7BkS1j_OQup7=w400", category: "Main" },
  { name: "Salmon Tataki", image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwepjqRBnBjZG_ErYX1a3PccGckw1vC2_LZpfVU15NZHr_liEGKE_Hwnp9CrsWfgCT98FNwALcHBnJoZTaxblWD2k9oUXa0qY5r6eii0hv6ae3kvhoW6_nRis5vL75PmF25nnSnTkYg=w400", category: "Appetizer" },
];

const REVIEWS: Review[] = [
  { author: "Kolajo Olajide", rating: 5, comment: "Kaly is one of the top rated restaurants on Victoria Island. Exquisite and good use of space with modern aesthetic.", date: "2 months ago" },
  { author: "Anthonia Itsekiri", rating: 5, comment: "Had dinner here and I totally loved it. The outdoor is amazing.. so beautiful. Highly recommend for date night.", date: "7 months ago" },
  { author: "Pineapple Folk", rating: 5, comment: "They have great food, excellent service and just a wonderful ambience. Very beautiful.", date: "2 months ago" },
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Experience', href: '#experience' },
    { name: 'Menu', href: '#menu' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 bg-white border-b border-ink/10 shadow-sm ${isScrolled ? 'py-4' : 'py-6'}`}>
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
        <div className="flex items-center gap-12">
          <a href="#" className="flex items-center gap-2">
            <span className="font-serif text-3xl tracking-[0.2em] text-ink font-light">KALY</span>
          </a>
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-[10px] uppercase tracking-[0.3em] font-semibold text-ink/60 hover:text-kaly-gold transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-8">
          <a 
            href="https://wa.me/2348092055555" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden md:block px-8 py-3 bg-ink text-paper text-[10px] uppercase tracking-widest font-bold hover:bg-kaly-gold transition-all duration-300 rounded-full"
          >
            Reservation
          </a>
          <button 
            className="text-ink"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-paper z-[60] p-12 flex flex-col justify-between"
          >
            <div className="flex justify-between items-center">
              <span className="font-serif text-3xl tracking-[0.2em]">KALY</span>
              <button onClick={() => setIsMobileMenuOpen(false)}><X size={32} /></button>
            </div>
            <div className="flex flex-col gap-8">
              {navLinks.map((link, i) => (
                <motion.a 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-5xl font-serif tracking-tight hover:text-kaly-gold italic"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
            <div className="space-y-4">
              <p className="text-[10px] uppercase tracking-widest text-ink/40">Victoria Island, Lagos</p>
              <div className="flex gap-6">
                <Instagram size={20} />
                <MessageCircle size={20} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen w-full flex items-center overflow-hidden bg-paper">
      <div className="max-w-7xl mx-auto px-8 w-full grid lg:grid-cols-2 gap-12 items-center py-20">
        <div className="z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="h-[1px] w-12 bg-kaly-gold"></div>
              <span className="text-kaly-gold uppercase tracking-[0.4em] text-[10px] font-bold">
                Victoria Island's Premier Destination
              </span>
            </div>
            <h1 className="font-serif text-7xl md:text-[110px] font-light tracking-tighter mb-10 leading-[0.85]">
              Elevated <br />
              <span className="italic serif-italic">Dining</span> <br />
              <span className="text-kaly-gold">& Lounge</span>
            </h1>
            <p className="text-ink/60 text-lg max-w-md mb-12 font-light leading-relaxed">
              Discover a sanctuary of intercontinental excellence on the 7th floor. 
              Panoramic views meet impeccable service in the heart of Lagos.
            </p>
            <div className="flex items-center gap-10">
              <a 
                href="#menu" 
                className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] font-bold"
              >
                Explore Menu 
                <div className="w-10 h-10 rounded-full border border-ink/10 flex items-center justify-center group-hover:bg-ink group-hover:text-paper transition-all">
                  <ArrowRight size={14} />
                </div>
              </a>
            </div>
          </motion.div>
        </div>

        <div className="relative h-[80vh] lg:h-[90vh]">
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full relative"
          >
            <div className="absolute inset-0 rounded-[40px] lg:rounded-[100px] overflow-hidden shadow-2xl">
              <img 
                src="https://lh3.googleusercontent.com/gps-cs-s/AHVAwer-oLt6gdJRx5VuWkwQAZIQpo9_AJMgIIGFwoeHL6Ga0_mwicF7FLti1AuHYtpW7rogi5Rnfqxtiwt0aBKmcZ_d663b5CQ5NcTXRq3k9EHgzhWf89l6cG3suWZ7pM_W7Lq7M59MF-uU-Y0=w1000" 
                alt="Kaly Interior" 
                className="w-full h-full object-cover scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Floating detail image */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="absolute -left-12 bottom-20 w-48 h-64 rounded-full overflow-hidden border-8 border-paper shadow-xl hidden xl:block"
            >
              <img 
                src="https://lh3.googleusercontent.com/gps-cs-s/AHVAweqjKYLNq0-C5NuEor91N7Fi83CW8z2Z9qr55hwVnA5YsI-879PmaB1F8apaju2t4g5UAgoNuRdyQzlsDVZNH-AVXZPE8L1z96U_RQkJVIWLlfxMuJ20lgQkDDeq5ukt5bE7g1Wl=w600" 
                alt="Detail" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            <div className="absolute -right-8 top-1/2 -translate-y-1/2 vertical-text hidden lg:block">
              <span className="text-[10px] uppercase tracking-[0.5em] text-ink/20 font-bold">ESTABLISHED 2021</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="py-40 px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-32 items-center">
          <div className="order-2 lg:order-1 relative">
             <div className="grid grid-cols-2 gap-6">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="aspect-[3/4] rounded-full overflow-hidden mt-12"
                >
                  <img src="https://lh3.googleusercontent.com/gps-cs-s/AHVAweqjKYLNq0-C5NuEor91N7Fi83CW8z2Z9qr55hwVnA5YsI-879PmaB1F8apaju2t4g5UAgoNuRdyQzlsDVZNH-AVXZPE8L1z96U_RQkJVIWLlfxMuJ20lgQkDDeq5ukt5bE7g1Wl=w600" alt="Food" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="aspect-[3/4] rounded-full overflow-hidden"
                >
                  <img src="https://lh3.googleusercontent.com/gps-cs-s/AHVAweqEEsCLE75gq3GfgPlLlUBF5rKg6FceDWRTimB5q5-HUybuHbCG6omur1Fy4LEX-DD2uBTA-1f1_3e20AA7If2Q6z_V1su6LargfJi6tF93s25g7uAPULeBktqEREMkdlb73Qn9xw=w600" alt="Cocktail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </motion.div>
             </div>
             <div className="absolute -right-10 top-1/2 -translate-y-1/2 vertical-text hidden lg:block">
                <span className="text-[10px] uppercase tracking-[0.5em] text-kaly-gold font-bold">THE KALY EXPERIENCE</span>
             </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <span className="text-kaly-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-6 block">Our Story</span>
            <h2 className="font-serif text-5xl md:text-7xl mb-10 leading-tight">
              Modern <br />
              <span className="italic serif-italic">Sophistication</span>
            </h2>
            <p className="text-ink/60 leading-relaxed mb-12 text-lg font-light">
              Kaly is more than a restaurant; it's a cultural landmark in Victoria Island. 
              Our glass-walled sanctuary on the 7th floor offers an unparalleled vantage point 
              of the city's evolution.
            </p>
            <div className="space-y-8">
              {[
                { title: "Rooftop Views", desc: "Panoramic vistas of Eko City." },
                { title: "Signature Mixology", desc: "Artisanal cocktails crafted by masters." },
                { title: "Global Cuisine", desc: "A journey through intercontinental flavors." }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-6 group">
                  <span className="font-serif text-2xl text-kaly-gold/30 group-hover:text-kaly-gold transition-colors">0{i+1}</span>
                  <div>
                    <h4 className="font-serif text-xl mb-1">{item.title}</h4>
                    <p className="text-ink/40 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const MenuSection = () => {
  return (
    <section id="menu" className="py-40 px-8 bg-paper">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-xl">
            <h2 className="font-serif text-5xl md:text-7xl mb-6 italic">Signature Selection</h2>
            <p className="text-ink/50 text-sm font-light uppercase tracking-widest">A curated journey through our finest offerings</p>
          </div>
          <div className="hidden md:block vertical-text">
            <span className="text-[10px] uppercase tracking-[0.5em] text-ink/10 font-bold">MENU HIGHLIGHTS</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {MENU_HIGHLIGHTS.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-3xl mb-8 shadow-sm group-hover:shadow-xl transition-all duration-500">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.3em] text-kaly-gold font-bold mb-2 block">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-2xl group-hover:text-kaly-gold transition-colors duration-300">
                    {item.name}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ReviewsSection = () => {
  return (
    <section id="reviews" className="py-40 px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-32">
          <span className="text-kaly-gold uppercase tracking-[0.4em] text-[10px] font-bold mb-6 block">Testimonials</span>
          <h2 className="font-serif text-5xl md:text-8xl italic">Guest Stories</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-16">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="text-6xl font-serif text-kaly-gold/10 absolute -top-10 -left-6">“</div>
              <p className="text-ink/70 text-lg leading-relaxed mb-10 font-light italic">
                {review.comment}
              </p>
              <div className="pt-8 border-t border-ink/5">
                <h4 className="font-serif text-xl mb-1">{review.author}</h4>
                <div className="flex justify-between items-center">
                  <div className="flex gap-1 text-kaly-gold">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={10} fill="currentColor" />
                    ))}
                  </div>
                  <span className="text-[9px] uppercase tracking-widest text-ink/30">{review.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-40 px-8 bg-paper">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-24">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-5xl md:text-7xl mb-16 italic">Connect <br />With Us</h2>
            
            <div className="space-y-12">
              <div className="flex gap-8 group">
                <div className="w-14 h-14 rounded-full border border-ink/5 flex items-center justify-center text-kaly-gold group-hover:bg-kaly-gold group-hover:text-paper transition-all shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-3">The Address</h4>
                  <p className="text-ink/50 text-sm leading-relaxed font-light">
                    7th floor NumberOne Lagos Building <br />
                    1 Akin Adesola road, Victoria Island <br />
                    Lagos, Nigeria
                  </p>
                </div>
              </div>

              <div className="flex gap-8 group">
                <div className="w-14 h-14 rounded-full border border-ink/5 flex items-center justify-center text-kaly-gold group-hover:bg-kaly-gold group-hover:text-paper transition-all shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-3">Reservations</h4>
                  <p className="text-ink/50 text-sm font-light">+234 809 205 5555</p>
                  <a href="mailto:reservations@kalyexperience.com" className="text-kaly-gold text-[10px] uppercase tracking-widest mt-3 block font-bold hover:underline">reservations@kalyexperience.com</a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white rounded-[40px] p-12 md:p-20 shadow-sm relative overflow-hidden">
              <div className="absolute top-10 right-10 vertical-text hidden md:block">
                <span className="text-[9px] uppercase tracking-[0.5em] text-ink/10 font-bold">RESERVATIONS</span>
              </div>
              <h3 className="font-serif text-4xl mb-10 italic">Plan Your Visit</h3>
              <p className="text-ink/50 mb-12 text-lg font-light leading-relaxed">
                Experience the pinnacle of Lagos dining. We recommend booking in advance to secure your preferred view.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                <a 
                  href="https://wa.me/2348092055555"
                  className="flex items-center justify-center gap-4 py-6 bg-ink text-paper rounded-2xl hover:bg-kaly-gold transition-all duration-500 group"
                >
                  <MessageCircle size={18} />
                  <span className="uppercase tracking-widest text-[10px] font-bold">WhatsApp</span>
                </a>
                <a 
                  href="mailto:reservations@kalyexperience.com"
                  className="flex items-center justify-center gap-4 py-6 border border-ink/10 rounded-2xl hover:bg-ink hover:text-paper transition-all duration-500 group"
                >
                  <Mail size={18} />
                  <span className="uppercase tracking-widest text-[10px] font-bold">Email Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-32 px-8 bg-white border-t border-ink/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-20 mb-24">
          <div className="md:col-span-2">
            <span className="font-serif text-4xl tracking-[0.2em] text-ink font-light mb-8 block">KALY</span>
            <p className="text-ink/40 text-sm max-w-xs leading-relaxed font-light italic">
              "Excellence is not an act, but a habit. We strive for perfection in every dish, every drink, and every moment."
            </p>
          </div>
          <div>
            <h5 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 text-kaly-gold">Navigation</h5>
            <ul className="space-y-4 text-sm text-ink/60 font-light">
              <li><a href="#experience" className="hover:text-ink transition-colors">Experience</a></li>
              <li><a href="#menu" className="hover:text-ink transition-colors">Menu</a></li>
              <li><a href="#reviews" className="hover:text-ink transition-colors">Reviews</a></li>
              <li><a href="#contact" className="hover:text-ink transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 text-kaly-gold">Social</h5>
            <ul className="space-y-4 text-sm text-ink/60 font-light">
              <li><a href="https://www.instagram.com/kalyexperience" className="hover:text-ink transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-ink transition-colors">WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-ink/5 gap-8">
          <p className="text-[10px] uppercase tracking-[0.4em] text-ink/30">© 2026 Kaly Restaurant & Bar Lounge</p>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.4em] text-ink/20">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-kaly-gold selection:text-paper overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <MenuSection />
        <ReviewsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
