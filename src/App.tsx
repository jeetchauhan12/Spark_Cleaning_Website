import { useState, useRef, FormEvent } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Phone, 
  Mail, 
  Star, 
  CheckCircle, 
  ChevronRight, 
  ArrowRight, 
  Menu, 
  X, 
  ShieldCheck, 
  Timer, 
  Award,
  CircleCheck,
  Check
} from 'lucide-react';
import BeforeAfterSlider from './components/BeforeAfterSlider';

interface Service {
  id: string;
  emoji: string;
  title: string;
  desc: string;
  price: string;
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('');
  const [formData, setFormData] = useState({
    mobile: '',
    name: '',
    serviceId: '',
  });
  const [successState, setSuccessState] = useState(false);
  const [bookingSuccessMsg, setBookingSuccessMsg] = useState('');

  const contactSectionRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const services: Service[] = [
    {
      id: 'home',
      emoji: '🏠',
      title: 'Home Deep Clean',
      desc: 'Complete medical-grade surface sanitization, dusting, and extraction polishing for all bedrooms, halls, and living zones.',
      price: 'Starting ₹1,499'
    },
    {
      id: 'office',
      emoji: '🏢',
      title: 'Office Cleaning',
      desc: 'Efficient commercial-grade scrubbing, cubicle sanitization, and lobby detailing for maximum hygiene and productivity.',
      price: 'Starting ₹2,999'
    },
    {
      id: 'upholstery',
      emoji: '🛋️',
      title: 'Sofa & Upholstery',
      desc: 'High-pressure steam extraction wash that restores original fabric gloss, removes tough stains, and destroys deep mites.',
      price: 'Starting ₹799'
    },
    {
      id: 'kitchen',
      emoji: '🍳',
      title: 'Kitchen Detailing',
      desc: 'Complete greasy oil exhaust extraction, stovetop de-scaling, tile scrubbing, and heavy-duty sink sanitizing.',
      price: 'Starting ₹999'
    },
    {
      id: 'car',
      emoji: '🚗',
      title: 'Car Interior Clean',
      desc: 'Full dashboard replenishment, leather vacuum wash, ceiling upholstery steam, and air quality purification.',
      price: 'Starting ₹699'
    },
    {
      id: 'construction',
      emoji: '🏗️',
      title: 'Post-Construction',
      desc: 'Ultra dust-extraction, cement/paint drop scrapings, window frame vacuuming, and high gloss touchups.',
      price: 'Starting ₹3,999'
    }
  ];

  const handleSelectService = (service: Service) => {
    setSelectedService(service.title);
    setFormData(prev => ({
      ...prev,
      serviceId: service.id
    }));

    // Scroll to contact form smoothly
    if (contactSectionRef.current) {
      contactSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Focus phone input with action delay for smoothness
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 600);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.mobile) return;
    
    const chosenServiceText = selectedService ? ` for the ${selectedService} package` : '';
    setSuccessState(true);
    setBookingSuccessMsg(
      `✨ SparkClean Pro booking desk received your request successfully!\n\nOur professional disinfection counselor will ring you back inside 10 minutes at: ${formData.mobile}${chosenServiceText}. Have a glorious, spotless day!`
    );
    // Reset forms
    setFormData({ mobile: '', name: '', serviceId: '' });
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary text-white font-body selection:bg-accent/30 selection:text-white">
      
      {/* DOT GRID OVERLAY */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-1" style={{ backgroundImage: `radial-gradient(#fff 1px, transparent 1px)`, backgroundSize: '24px 24px' }}></div>

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-[1000] bg-bg-primary/85 backdrop-blur-xl border-b border-white/5 px-6 md:px-12 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="flex items-center gap-1 font-heading text-2xl font-black italic tracking-tight select-none">
            <span className="text-accent">Spark</span>
            <span className="text-white font-light">Clean</span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
            <button onClick={() => scrollToSection('services')} className="hover:text-accent opacity-85 transition-colors cursor-pointer">Services</button>
            <button onClick={() => scrollToSection('results')} className="hover:text-accent opacity-85 transition-colors cursor-pointer">Results</button>
            <button onClick={() => scrollToSection('process')} className="hover:text-accent opacity-85 transition-colors cursor-pointer">Process</button>
            <button onClick={() => scrollToSection('reviews')} className="hover:text-accent opacity-85 transition-colors cursor-pointer">Reviews</button>
            <button 
              onClick={() => {
                if (contactSectionRef.current) contactSectionRef.current.scrollIntoView({ behavior: 'smooth' });
              }} 
              className="px-6 py-2.5 bg-accent text-bg-primary rounded-full font-bold transition-all transform hover:-translate-y-0.5 active:translate-y-0 hover:shadow-[0_0_20px_rgba(0,201,167,0.4)] cursor-pointer"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="md:hidden text-white/80 hover:text-white p-2"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="absolute top-[100%] left-0 w-full bg-bg-secondary border-b border-white/10 p-6 flex flex-col gap-4 animate-fade-in shadow-2xl md:hidden">
            <button onClick={() => scrollToSection('services')} className="text-left py-2 font-medium border-b border-white/5 text-white/80 hover:text-white">Services</button>
            <button onClick={() => scrollToSection('results')} className="text-left py-2 font-medium border-b border-white/5 text-white/80 hover:text-white">Results</button>
            <button onClick={() => scrollToSection('process')} className="text-left py-2 font-medium border-b border-white/5 text-white/80 hover:text-white">Process</button>
            <button onClick={() => scrollToSection('reviews')} className="text-left py-2 font-medium border-b border-white/5 text-white/80 hover:text-white">Reviews</button>
            <button 
              onClick={() => {
                setMobileMenuOpen(false);
                if (contactSectionRef.current) contactSectionRef.current.scrollIntoView({ behavior: 'smooth' });
              }} 
              className="w-full text-center py-3 bg-accent text-bg-primary rounded-full font-bold shadow-lg"
            >
              Book Now
            </button>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-6 md:px-12 bg-[radial-gradient(circle_at_50%_50%,rgba(0,201,167,0.12)_0%,transparent_68%)]">
        <div className="absolute inset-0 pointer-events-none bg-radial-grid opacity-80 z-0"></div>
        <div className="max-w-4xl mx-auto text-center z-10 flex flex-col items-center">
          
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/25 text-accent text-xs font-semibold tracking-wider uppercase mb-8 animate-pulse">
            <Sparkles size={13} />
            Professional Cleaning Services
          </div>

          <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl font-bold leading-[1.1] mb-6 tracking-tight">
            We Make Your Space<br />
            <span className="text-accent italic font-normal">Shine</span> Brilliantly.
          </h1>

          <p className="max-w-2xl text-white/70 text-lg leading-relaxed mb-10">
            Experience Ahmedabad's ultimate luxury residential and commercial cleaning elites. Meticulous non-toxic sanitization, certified specialists, and a spotless shine guaranteed.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <button 
              onClick={() => {
                if (contactSectionRef.current) contactSectionRef.current.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn px-8 py-4 bg-accent text-bg-primary rounded-full font-bold hover:bg-[#00E4BC] transform hover:-translate-y-0.5 active:translate-y-0 shadow-[0_8px_25px_rgba(0,201,167,0.35)] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Get Free Quote <ArrowRight size={16} />
            </button>
            <button 
              onClick={() => scrollToSection('results')}
              className="btn px-8 py-4 border-2 border-accent/50 hover:border-accent bg-transparent text-white rounded-full font-bold hover:bg-accent/5 transform hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-1 cursor-pointer"
            >
              See Our Work ↓
            </button>
          </div>

          {/* STATISTICS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-3xl">
            <div className="bg-bg-secondary/40 border border-white/5 rounded-2xl p-6 shadow-2xl backdrop-blur-md animate-float" style={{ animationDelay: '0s' }}>
              <div className="text-3xl sm:text-4xl font-heading font-black text-accent mb-1">2K+</div>
              <div className="text-xs text-white/55 font-semibold uppercase tracking-wider">Happy Clients</div>
            </div>
            
            <div className="bg-bg-secondary/40 border border-white/5 rounded-2xl p-6 shadow-2xl backdrop-blur-md animate-float" style={{ animationDelay: '1.2s' }}>
              <div className="text-3xl sm:text-4xl font-heading font-black text-accent mb-1">98%</div>
              <div className="text-xs text-white/55 font-semibold uppercase tracking-wider">Satisfaction</div>
            </div>

            <div className="bg-bg-secondary/40 border border-white/5 rounded-2xl p-6 shadow-2xl backdrop-blur-md animate-float" style={{ animationDelay: '2.4s' }}>
              <div className="text-3xl sm:text-4xl font-heading font-black text-accent mb-1">5 ★</div>
              <div className="text-xs text-white/55 font-semibold uppercase tracking-wider">Rated Service</div>
            </div>
          </div>

        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-semibold tracking-widest text-accent uppercase block mb-3">What We Offer</span>
            <h2 className="font-heading text-3xl sm:text-5xl font-black mb-4">Our Cleaning Services</h2>
            <div className="w-16 h-1 bg-accent/40 mx-auto mb-4 rounded-full"></div>
            <p className="text-white/60">
              Premium, high-performance sanitization options tailored specifically to match your space's elite requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div 
                key={service.id} 
                className="bg-bg-secondary border border-white/5 rounded-2xl p-8 hover:border-accent/40 hover:shadow-[0_12px_30px_rgba(0,201,167,0.15)] transition-all duration-400 flex flex-col justify-between relative overflow-hidden group"
              >
                {/* Visual glow background */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-radial-gradient from-accent/10 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-2xl mb-6 text-accent">
                    {service.emoji}
                  </div>
                  <h3 className="font-heading text-xl font-bold mb-3 text-white group-hover:text-accent transition-colors">{service.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed mb-6">{service.desc}</p>
                </div>

                <div className="mt-4 pt-6 border-t border-white/5 flex items-center justify-between">
                  <span className="font-mono text-accent font-semibold">{service.price}</span>
                  <button 
                    onClick={() => handleSelectService(service)}
                    className="px-4 py-2 text-xs font-semibold border border-accent/40 hover:border-accent bg-transparent text-white hover:bg-accent hover:text-bg-primary rounded-full transition-all duration-300 cursor-pointer"
                  >
                    Book This
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* BEFORE & AFTER SECTION */}
      <section id="results" className="py-24 px-6 md:px-12 bg-bg-secondary/20 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-semibold tracking-widest text-accent uppercase block mb-3">Real Results</span>
            <h2 className="font-heading text-3xl sm:text-5xl font-black mb-4">Before & After</h2>
            <div className="w-16 h-1 bg-accent/40 mx-auto mb-4 rounded-full"></div>
            <p className="text-white/60">
              Drag the vertical sliders with your mouse or swipe with your finger to witness our meticulous cleaning power in real-time.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Slider 1: Kitchen */}
            <BeforeAfterSlider
              title="Kitchen Deep Clean"
              duration="3 Hours"
              afterContent={
                <svg viewBox="0 0 400 300" className="w-full h-full block" xmlns="http://www.w3.org/2000/svg">
                  <rect width="400" height="300" fill="#112240" />
                  <path d="M 0,55 L 400,55 M 0,110 L 400,110 M 0,165 L 400,165 M 50,0 L 50,300 M 100,0 L 100,300 M 150,0 L 150,300 M 200,0 L 200,300 M 250,0 L 250,300 M 300,0 L 300,300 M 350,0 L 350,300" stroke="rgba(0, 201, 167, 0.04)" strokeWidth="2"/>
                  <rect x="0" y="210" width="400" height="90" fill="#0A1628" stroke="rgba(0, 201, 167, 0.15)" strokeWidth="2"/>
                  <path d="M 60,210 L 80,210 C 90,210 95,200 95,190 L 95,140 C 95,110 70,110 70,120" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round"/>
                  <path d="M 70,120 L 70,130" fill="none" stroke="#00C9A7" strokeWidth="4" strokeLinecap="round"/>
                  <path d="M 120,80 Q 120,95 105,95 Q 120,95 120,110 Q 120,95 135,95 Q 120,95 120,80" fill="#00C9A7" />
                  <path d="M 320,110 Q 320,120 310,120 Q 320,120 320,130 Q 320,120 330,120 Q 320,120 320,110" fill="#FFD166" />
                  <path d="M 180,230 Q 180,235 175,235 Q 180,235 180,240 Q 180,235 185,235 Q 180,235 180,230" fill="#FFFFFF" />
                </svg>
              }
              beforeContent={
                <svg viewBox="0 0 400 300" className="w-full h-full block" xmlns="http://www.w3.org/2000/svg">
                  <rect width="400" height="300" fill="#1b222c" />
                  <path d="M 0,55 L 400,55 M 0,110 L 400,110 M 0,165 L 400,165 M 50,0 L 50,300 M 100,0 L 100,300 M 150,0 L 150,300 M 200,0 L 200,300 M 250,0 L 250,300 M 300,0 L 300,300 M 350,0 L 350,300" stroke="rgba(139, 90, 43, 0.12)" strokeWidth="2"/>
                  <rect x="0" y="210" width="400" height="90" fill="#121820" />
                  <path d="M 60,210 L 80,210 C 90,210 95,200 95,190 L 95,140 C 95,110 70,110 70,120" fill="none" stroke="#6a727c" strokeWidth="8" strokeLinecap="round"/>
                  <circle cx="150" cy="120" r="40" fill="#8B5A2B" opacity="0.3" />
                  <circle cx="280" cy="160" r="28" fill="#5C4033" opacity="0.45" />
                  <circle cx="80" cy="235" r="24" fill="#111" opacity="0.5" />
                </svg>
              }
            />

            {/* Slider 2: Sofa Steam */}
            <BeforeAfterSlider
              title="Sofa Steam Cleaning"
              duration="2 Hours"
              afterContent={
                <svg viewBox="0 0 400 300" className="w-full h-full block" xmlns="http://www.w3.org/2000/svg">
                  <rect width="400" height="300" fill="#112240" />
                  <rect x="0" y="200" width="400" height="100" fill="#0A1628" />
                  <line x1="0" y1="200" x2="400" y2="200" stroke="rgba(0,201,167,0.12)" strokeWidth="2"/>
                  <rect x="70" y="110" width="260" height="70" rx="15" fill="#00C9A7" opacity="0.9" stroke="rgba(255,255,255,0.1)" strokeWidth="2"/>
                  <rect x="60" y="150" width="280" height="40" rx="12" fill="#009C80" />
                  <rect x="50" y="130" width="20" height="60" rx="8" fill="#008069" />
                  <rect x="330" y="130" width="20" height="60" rx="8" fill="#008069" />
                  <line x1="80" y1="190" x2="70" y2="220" stroke="#FFD166" strokeWidth="6" strokeLinecap="round"/>
                  <line x1="320" y1="190" x2="330" y2="220" stroke="#FFD166" strokeWidth="6" strokeLinecap="round"/>
                  <path d="M 50,80 Q 50,90 40,90 Q 50,90 50,100 Q 50,90 60,90 Q 50,90 50,80" fill="#FFD166" />
                  <path d="M 230,120 Q 230,125 225,125 Q 230,125 230,130 Q 230,125 235,125" fill="#FFFFFF" />
                </svg>
              }
              beforeContent={
                <svg viewBox="0 0 400 300" className="w-full h-full block" xmlns="http://www.w3.org/2000/svg">
                  <rect width="400" height="300" fill="#1b222c" />
                  <rect x="0" y="200" width="400" height="100" fill="#121820" />
                  <rect x="70" y="110" width="260" height="70" rx="15" fill="#4a5553" />
                  <rect x="60" y="150" width="280" height="40" rx="12" fill="#3c4543" />
                  <rect x="50" y="130" width="20" height="60" rx="8" fill="#2c3331" />
                  <rect x="330" y="130" width="20" height="60" rx="8" fill="#2c3331" />
                  <line x1="80" y1="190" x2="70" y2="220" stroke="#7a6c4b" strokeWidth="6" strokeLinecap="round"/>
                  <line x1="320" y1="190" x2="330" y2="220" stroke="#7a6c4b" strokeWidth="6" strokeLinecap="round"/>
                  <circle cx="120" cy="140" r="14" fill="#1a120b" opacity="0.6" />
                  <circle cx="250" cy="165" r="20" fill="#2d2218" opacity="0.5" />
                </svg>
              }
            />

            {/* Slider 3: Bathroom */}
            <BeforeAfterSlider
              title="Bathroom Sanitization"
              duration="1.5 Hours"
              afterContent={
                <svg viewBox="0 0 400 300" className="w-full h-full block" xmlns="http://www.w3.org/2000/svg">
                  <rect width="400" height="300" fill="#112240" />
                  <path d="M 0,35 L 400,35 M 0,70 L 400,70 M 0,105 L 400,105 M 0,140 L 400,140 M 0,175 L 400,175 M 0,210 L 400,210 M35,0 L 35,300 M 70,0 L 70,300 M 105,0 L 105,300 M 140,0 L 140,300 M 175,0 L 175,300 M 210,0 L 210,300 M 245,0 L 245,300 M 280,0 L 280,300 M 315,0 L 315,300" stroke="rgba(0, 201, 167, 0.05)" strokeWidth="1.5"/>
                  <circle cx="200" cy="110" r="66" fill="none" stroke="#00C9A7" strokeWidth="4" />
                  <circle cx="200" cy="110" r="62" fill="#0A1628" />
                  <rect x="140" y="210" width="120" height="8" rx="2" fill="#FFFFFF" opacity="0.9" />
                  <path d="M 200,210 L 200,185 C 200,175 190,175 190,180" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round"/>
                  <path d="M 120,80 Q 120,90 110,90 Q 120,90 120,100" fill="#FFFFFF" />
                  <path d="M 285,185 Q 285,190 280,190 Q 285,190 285,195" fill="#00C9A7" />
                </svg>
              }
              beforeContent={
                <svg viewBox="0 0 400 300" className="w-full h-full block" xmlns="http://www.w3.org/2000/svg">
                  <rect width="400" height="300" fill="#1b222c" />
                  <path d="M 0,35 L 400,35 M 0,70 L 400,70 M 0,105 L 400,105 M 0,140 L 400,140 M 0,175 L 400,175 M 0,210 L 400,210" stroke="rgba(139, 90, 43, 0.1)" strokeWidth="1.5"/>
                  <circle cx="200" cy="110" r="66" fill="none" stroke="#4a535b" strokeWidth="4" />
                  <circle cx="200" cy="110" r="62" fill="#121820" />
                  <rect x="140" y="210" width="120" height="8" rx="2" fill="#4a535b" />
                  <path d="M 200,210 L 200,185 C 200,175 190,175 190,180" fill="none" stroke="#4a535b" strokeWidth="6" strokeLinecap="round"/>
                  <circle cx="90" cy="90" r="9" fill="#5C4033" opacity="0.5" />
                  <circle cx="210" cy="210" r="12" fill="#8B5A2B" opacity="0.55" />
                  <line x1="200" y1="210" x2="200" y2="245" stroke="#8B5A2B" strokeWidth="2" opacity="0.4"/>
                </svg>
              }
            />

          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section id="process" className="py-24 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-semibold tracking-widest text-accent uppercase block mb-3">How It Works</span>
            <h2 className="font-heading text-3xl sm:text-5xl font-black mb-4">Our Simple Process</h2>
            <div className="w-16 h-1 bg-accent/40 mx-auto mb-4 rounded-full"></div>
            <p className="text-white/60">
              Four easy coordinates matching professional perfection with your busy schedule.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            
            <div className="bg-bg-secondary border border-white/5 rounded-2xl p-8 hover:-translate-y-1 transition-transform relative">
              <div className="w-12 h-12 rounded-full bg-bg-primary border-2 border-accent text-accent font-heading text-lg font-black flex items-center justify-center mb-6">
                1
              </div>
              <h3 className="font-heading text-lg font-bold mb-2">Book Online</h3>
              <p className="text-sm text-white/60 leading-relaxed">
                Choose your custom service package, specify localized dimensions, and lock in your convenient date in under 60 seconds.
              </p>
            </div>

            <div className="bg-bg-secondary border border-white/5 rounded-2xl p-8 hover:-translate-y-1 transition-transform relative">
              <div className="w-12 h-12 rounded-full bg-bg-primary border-2 border-accent text-accent font-heading text-lg font-black flex items-center justify-center mb-6">
                2
              </div>
              <h3 className="font-heading text-lg font-bold mb-2">We Confirm</h3>
              <p className="text-sm text-white/60 leading-relaxed">
                Your secure account immediately sends an elite cleaner profile, along with accurate certification credentials.
              </p>
            </div>

            <div className="bg-bg-secondary border border-white/5 rounded-2xl p-8 hover:-translate-y-1 transition-transform relative">
              <div className="w-12 h-12 rounded-full bg-bg-primary border-2 border-accent text-accent font-heading text-lg font-black flex items-center justify-center mb-6">
                3
              </div>
              <h3 className="font-heading text-lg font-bold mb-2">We Clean</h3>
              <p className="text-sm text-white/60 leading-relaxed">
                Our certified expert specialists arrive punctually, equipped with premium medical-grade solutions and HEPA extraction tech.
              </p>
            </div>

            <div className="bg-bg-secondary border border-white/5 rounded-2xl p-8 hover:-translate-y-1 transition-transform relative">
              <div className="w-12 h-12 rounded-full bg-bg-primary border-2 border-accent text-accent font-heading text-lg font-black flex items-center justify-center mb-6">
                4
              </div>
              <h3 className="font-heading text-lg font-bold mb-2">You Relax</h3>
              <p className="text-sm text-white/60 leading-relaxed">
                Enjoy spectacular shine. Guarded completely by our landmark 100% Spark-Refresher satisfaction reclean guarantee.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="reviews" className="py-24 px-6 md:px-12 bg-bg-secondary/20 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-semibold tracking-widest text-accent uppercase block mb-3">Client Love</span>
            <h2 className="font-heading text-3xl sm:text-5xl font-black mb-4">Tested & Trusted</h2>
            <div className="w-16 h-1 bg-accent/40 mx-auto mb-4 rounded-full"></div>
            <p className="text-white/60">
              Listen directly to residential and commercial operators who trust SparkClean Pro across Gujarat's elite communities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Review 1 */}
            <div className="bg-bg-secondary border border-white/5 rounded-2xl p-8 flex flex-col justify-between gap-6 hover:border-white/10 transition-colors">
              <div>
                <div className="flex gap-1 text-highlight mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-white/90 italic leading-relaxed text-sm">
                  "The heavy grease extraction on the kitchen deep clean was unbelievable. Every steel handle and tile alignment is glistening with an absolute premium shine. Truly five-star specialists!"
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center font-bold text-accent">
                  P
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Priya Sharma</h4>
                  <p className="text-[11px] text-white/50">Ahmedabad, Gujarat</p>
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-bg-secondary border border-white/5 rounded-2xl p-8 flex flex-col justify-between gap-6 hover:border-white/10 transition-colors">
              <div>
                <div className="flex gap-1 text-highlight mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-white/90 italic leading-relaxed text-sm">
                  "Spontaneous, quiet, and hyper-diligent during our overnight office scrubbing. We walked into a fully rejuvenated workstation cabin environment. Unmatched luxury commercial standard."
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center font-bold text-accent">
                  R
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Rahul Mehta</h4>
                  <p className="text-[11px] text-white/50">Surat, Gujarat</p>
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-bg-secondary border border-white/5 rounded-2xl p-8 flex flex-col justify-between gap-6 hover:border-white/10 transition-colors">
              <div>
                <div className="flex gap-1 text-highlight mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-white/90 italic leading-relaxed text-sm">
                  "Reconstructed dust had flooded all ventilation gaps. The SparkClean Pro crew tackled the site painstakingly, polishing every marble slab into mirror reflections. Perfect delivery!"
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center font-bold text-accent">
                  A
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Anita Patel</h4>
                  <p className="text-[11px] text-white/50">Vadodara, Gujarat</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA / CONTACT FORM SECTION */}
      <section ref={contactSectionRef} id="contact" className="py-24 px-6 md:px-12 relative overflow-hidden border-t border-white/5">
        
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full filter blur-[120px] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto z-10 relative">
          <div className="bg-bg-secondary border border-accent/15 rounded-3xl p-8 md:p-12 shadow-[0_15px_40px_rgba(0,0,0,0.4)]">
            
            {successState ? (
              <div className="text-center py-10 animate-fade-in flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-accent/15 border border-accent/30 text-accent flex items-center justify-center mb-6">
                  <Check size={32} />
                </div>
                <h3 className="font-heading text-2xl md:text-3xl font-bold mb-4 text-white">Booking Dispatch Confirmed!</h3>
                <div className="text-white/80 whitespace-pre-line text-sm max-w-xl leading-relaxed bg-bg-primary/50 p-6 rounded-2xl border border-white/5 mb-8">
                  {bookingSuccessMsg}
                </div>
                <button 
                  onClick={() => setSuccessState(false)}
                  className="px-6 py-2.5 bg-accent text-bg-primary rounded-full font-bold transition-all hover:scale-105 cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <div>
                <div className="text-center max-w-xl mx-auto mb-10">
                  <h2 className="font-heading text-3xl md:text-4xl font-black mb-4">
                    Ready for a Spotless <span className="text-accent italic font-normal">Space?</span>
                  </h2>
                  <p className="text-sm text-white/60 leading-relaxed">
                    Call our specialist division within 10 minutes or register your contact details below to lock down your premium free estimate today.
                  </p>
                </div>

                <form onSubmit={handleFormSubmit} className="max-w-lg mx-auto flex flex-col gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">Selected Package</label>
                    <div className="grid grid-cols-2 gap-3">
                      {services.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setSelectedService(item.id === formData.serviceId ? '' : item.title);
                            setFormData(prev => ({
                              ...prev,
                              serviceId: item.id === prev.serviceId ? '' : item.id
                            }));
                          }}
                          className={`p-3 rounded-xl border text-xs text-left transition-all flex items-center gap-2 cursor-pointer ${
                            formData.serviceId === item.id 
                            ? 'bg-accent/15 border-accent text-white font-bold' 
                            : 'bg-bg-primary/40 border-white/15 hover:border-white/30 text-white/75'
                          }`}
                        >
                          <span className="text-base">{item.emoji}</span>
                          <span className="truncate">{item.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="client-name" className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">Your Name</label>
                    <input 
                      id="client-name"
                      type="text" 
                      placeholder="e.g. Joy Chauhan"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-bg-primary border border-white/15 focus:border-accent hover:border-white/30 rounded-full px-6 py-3.5 text-sm transition-all focus:outline-none placeholder:text-white/30"
                    />
                  </div>

                  <div>
                    <label htmlFor="client-phone" className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">Mobile Number (Required)</label>
                    <input 
                      id="client-phone"
                      ref={inputRef}
                      type="tel" 
                      placeholder="e.g. +91 98765 43210"
                      required
                      value={formData.mobile}
                      onChange={(e) => setFormData(prev => ({ ...prev, mobile: e.target.value }))}
                      className="w-full bg-bg-primary border border-white/15 focus:border-accent hover:border-white/30 rounded-full px-6 py-3.5 text-sm transition-all focus:outline-none placeholder:text-white/30 font-mono text-white"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full py-4 bg-accent text-bg-primary hover:bg-[#00E4BC] rounded-full font-bold transition-all hover:scale-101 active:scale-99 shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Get Free Quote <ArrowRight size={18} />
                  </button>

                  <p className="text-center text-xs text-accent font-semibold tracking-wide">
                    ✓ No spam · ✓ Free estimate · ✓ No obligation
                  </p>
                </form>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#050C16] border-t border-white/5 py-16 px-6 md:px-12 text-sm text-white/60">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="flex flex-col gap-4">
            <a href="#" className="font-heading text-2xl font-black italic tracking-tight text-accent select-none">
              Spark<span className="text-white font-light">Clean</span>
            </a>
            <p className="leading-relaxed text-sm">
              Premium, high-performance cleaning solutions crafted painstakingly for Ahmedabad's finest residential and commercial spaces.
            </p>
          </div>

          <div>
            <h4 className="text-white text-xs font-extrabold uppercase tracking-widest mb-4">Services</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li><button onClick={() => scrollToSection('services')} className="hover:text-accent cursor-pointer transition-colors text-left">Home Deep Clean</button></li>
              <li><button onClick={() => scrollToSection('services')} className="hover:text-accent cursor-pointer transition-colors text-left">Office Scrubbing</button></li>
              <li><button onClick={() => scrollToSection('services')} className="hover:text-accent cursor-pointer transition-colors text-left">Upholstery Wash</button></li>
              <li><button onClick={() => scrollToSection('services')} className="hover:text-accent cursor-pointer transition-colors text-left">Kitchen Detailing</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-extrabold uppercase tracking-widest mb-4">Company</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li><button onClick={() => scrollToSection('process')} className="hover:text-accent cursor-pointer transition-colors text-left">Our Simple Process</button></li>
              <li><button onClick={() => scrollToSection('reviews')} className="hover:text-accent cursor-pointer transition-colors text-left">Tested & Trusted</button></li>
              <li><button onClick={() => {
                if (contactSectionRef.current) contactSectionRef.current.scrollIntoView({ behavior: 'smooth' });
              }} className="hover:text-accent cursor-pointer transition-colors text-left">Elite Quote Desk</button></li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-white text-xs font-extrabold uppercase tracking-widest mb-4">Contact Info</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li className="flex items-center gap-2">📞 <span className="font-mono">+91 98765 43210</span></li>
              <li className="flex items-center gap-2">✉️ <span>hello@sparkclean.in</span></li>
              <li className="flex items-center gap-2">📍 <span>Ahmedabad, Gujarat</span></li>
            </ul>
          </div>

        </div>

        <hr className="border-white/5 mb-8" />

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-white/40">© 2026 SparkClean Pro. Crafted painstakingly for premium hygiene standard.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent/15 hover:border-accent transition-colors">📸</a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent/15 hover:border-accent transition-colors">👤</a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent/15 hover:border-accent transition-colors">💬</a>
          </div>
        </div>

      </footer>

    </div>
  );
}
