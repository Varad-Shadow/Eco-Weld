import { useState, useEffect, useRef, useCallback } from 'react'
import './App.css'
import { imageUrls } from './ImagePlaceholders.jsx'

/* ─────────────────────────────────────────────
   COMPANY DATA
───────────────────────────────────────────── */
const companyData = {
  name: 'ECO-WELD GLOBAL EQUIPMENTS LLP',
  tagline: 'Building strength in steel. Delivering excellence in every project.',
  about:
    "Welcome to Eco-Weld Global Equipment's LLP, where engineering expertise meets manufacturing excellence. With a strong foundation in fabrication, precision manufacturing, and industrial solutions, we are committed to delivering products that combine durability, functionality, and superior craftsmanship.\n\nOur capabilities span across Metal fabrication, Industrial manufacturing, Custom-built Components, and Engineering Solutions designed to support industries such as construction, infrastructure, automotive, machinery, and energy.\n\nDriven by innovation and powered by experience, Eco-Weld Global Equipment's LLP continues to build a reputation as a trusted partner in fabrication and manufacturing.",
  contact: {
    address: 'Survey No 73, New Bypass Road, Vitthal Nagar, Dehugaon - 412109',
    phone: ['+91 8097736357', '+91 9890326604'],
    email: 'admin@eco-weld.com',
    mapLink: 'https://maps.app.goo.gl/wJWyBCXYRZimnCvb9',
  },
  heroSlides: [
    {
      badge: 'ISO 9001:2015 Certified',
      title: 'Engineering Excellence',
      highlight: 'in Steel Fabrication',
      subtitle: 'Precision Manufacturing for Industrial Success',
      description:
        'Delivering high-quality pressure vessels, reactors, and industrial equipment across diverse sectors with world-class quality.',
      Component: 'WeldingCanvas', // mapped inside component
    },
    {
      badge: 'Advanced Technology',
      title: 'CNC Plasma Cutting',
      highlight: 'at its Finest',
      subtitle: 'Stainless Steel • Alloy Steel • Aluminum',
      description:
        'State-of-the-art cutting technology for precise industrial components with micron-level accuracy.',
      Component: 'CNCCanvas',
    },
    {
      badge: 'Environmental Solutions',
      title: 'ESP & Bag Filter',
      highlight: 'Solutions',
      subtitle: 'Complete Air Pollution Control Systems',
      description:
        'Complete fabrication of air pollution control systems and industrial filtration equipment.',
      Component: 'FilterCanvas',
    },
  ],
  stats: [
    { value: '500+', label: 'Projects Completed' },
    { value: '15+', label: 'Years Experience' },
    { value: '50+', label: 'Expert Engineers' },
    { value: '99%', label: 'Client Satisfaction' },
  ],
  vision: 'To become a trusted leader in fabrication and industrial manufacturing solutions.',
  mission: 'Deliver high quality fabricated products through innovation, precision and strong partnerships.',
  strengths: [
    { icon: '🎯', title: 'Experienced Team', desc: 'Skilled engineers with decades of expertise' },
    { icon: '⚙️', title: 'Advanced Technology', desc: 'State-of-the-art fabrication equipment' },
    { icon: '🔬', title: 'Quality Inspection', desc: 'Rigorous testing and quality assurance' },
    { icon: '🛠️', title: 'Custom Engineering', desc: 'Tailored solutions for every requirement' },
  ],
  industriesServed: [
    { name: 'Construction', icon: '🏗️', desc: 'Structural steel & heavy fabrication' },
    { name: 'Infrastructure', icon: '🌉', desc: 'Bridge & infrastructure components' },
    { name: 'Automotive', icon: '🚗', desc: 'Precision auto parts manufacturing' },
    { name: 'Machinery', icon: '⚙️', desc: 'Industrial machine components' },
    { name: 'Energy', icon: '⚡', desc: 'Power plant & energy systems' },
    { name: 'Industrial Plants', icon: '🏭', desc: 'Full plant fabrication solutions' },
  ],
  services: [
    {
      name: 'Pressure Vessel',
      icon: '🏗️',
      description: 'High strength pressure vessels designed for industrial applications with precision fabrication and exceptional durability.',
      features: ['ASME Certified', 'Custom Sizes', 'High Pressure Rating'],
    },
    {
      name: 'Reactor',
      icon: '⚗️',
      description: 'Industrial reactors used in chemical and process industries manufactured with premium, high quality steel alloys.',
      features: ['Chemical Grade', 'SS & Alloy Steel', 'Custom Design'],
    },
    {
      name: 'Dryer Equipment',
      icon: '🌡️',
      description: 'Heavy-duty industrial dryers designed for efficient and reliable drying processes in all process industries.',
      features: ['Energy Efficient', 'All Capacities', 'Uniform Drying'],
    },
    {
      name: 'Air Receiver Tank',
      icon: '💨',
      description: 'Air storage tanks used in compressor systems ensuring stable and consistent compressed air supply.',
      features: ['IS 2825 Compliant', 'Vertical & Horizontal', 'IS/IBR Tested'],
    },
    {
      name: 'ESP Structure',
      icon: '🔷',
      description: 'Complete structural components including columns, beams, bracings and casing assemblies for precipitator systems.',
      features: ['Full Assemblies', 'Heavy Gauge', 'Anti-Corrosion'],
    },
    {
      name: 'Bag Filter Systems',
      icon: '🔍',
      description: 'Support structures, hoppers, dampers, ducts and complete dust collection systems for industrial filtration.',
      features: ['High Filtration', 'Low Emission', 'Easy Maintenance'],
    },
    {
      name: 'Dust Collectors',
      icon: '🌀',
      description: 'Complete dust collection systems including MTSA, TMC, Cyclone and all related components for clean air.',
      features: ['MTSA & TMC', 'Cyclone Type', 'Bag House Units'],
    },
    {
      name: 'CNC Plasma Cutting',
      icon: '⚡',
      description: 'Precision CNC plasma cutting services for Stainless Steel, Alloy Steel and Aluminum with exact tolerances.',
      features: ['CNC Precision', 'SS / MS / AL', 'Complex Profiles'],
    },
    {
      name: 'Heavy Fabrication',
      icon: '🔧',
      description: 'Large-scale structural fabrication and industrial manufacturing for the most complex engineering projects.',
      features: ['Structural Steel', 'Large Scale', 'Site Erection'],
    },
  ],
  whyChooseUs: [
    { icon: '🏆', title: 'ISO 9001:2015 Certified', desc: 'World-class quality management' },
    { icon: '🔬', title: 'Quality Steel Fabrication', desc: 'Premium materials, zero compromise' },
    { icon: '👷', title: 'Experienced Engineers', desc: '50+ skilled professionals on team' },
    { icon: '🎯', title: 'Precision Manufacturing', desc: 'Micron-level accuracy guaranteed' },
    { icon: '🚀', title: 'Reliable Delivery', desc: 'On-time every time, always' },
    { icon: '💡', title: 'Custom Solutions', desc: 'Engineered for your exact needs' },
  ],
  certificates: [
    {
      name: 'ISO 9001:2015',
      details: 'Certified for manufacturing and supply of heavy structural fabricated assemblies and boiler structural assemblies',
      validity: 'Valid until 2029',
      icon: '🏆',
      color: '#f7931e',
    },
    {
      name: 'ZED Certificate',
      details: 'Zero Defect Zero Effect — recognized for energy efficient and environmentally responsible manufacturing',
      icon: '♻️',
      color: '#48bb78',
    },
  ],
}

/* ─────────────────────────────────────────────
   DYNAMIC ANIMATION BACKGROUNDS
───────────────────────────────────────────── */

const WeldingCanvas = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return; const ctx = canvas.getContext('2d');
    let animId;
    class Spark {
      constructor(w, h) { this.w=w; this.h=h; this.reset(true); }
      reset(initial) {
        this.x = this.w * 0.5 + (Math.random()-0.5)*100;
        this.y = this.h * 0.7 + (Math.random()-0.5)*100;
        this.vx = (Math.random()-0.5) * 12;
        this.vy = (Math.random()-1) * 15 - 2;
        this.size = Math.random() * 3 + 1.5;
        this.life = initial ? Math.random() : 1;
        this.decay = Math.random() * 0.02 + 0.01;
      }
      update() {
        this.x += this.vx; this.y += this.vy;
        this.vy += 0.3;
        this.life -= this.decay;
        if(this.life <= 0) this.reset();
      }
      draw(c) {
        c.beginPath(); c.arc(this.x, this.y, this.size, 0, Math.PI*2);
        c.fillStyle = `rgba(255, ${Math.floor(this.life*200+50)}, 0, ${this.life})`;
        c.fill();
      }
    }
    const sparks = [];
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', resize); resize();
    for(let i=0; i<150; i++) sparks.push(new Spark(canvas.width, canvas.height));
    let time = 0;
    const animate = () => {
      time += 0.1;
      ctx.fillStyle = 'rgba(2, 6, 23, 0.4)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      const intensity = Math.sin(time)*0.5 + Math.random()*0.5;
      const grad = ctx.createRadialGradient(canvas.width*0.5, canvas.height*0.7, 0, canvas.width*0.5, canvas.height*0.7, 500);
      grad.addColorStop(0, `rgba(100, 200, 255, ${0.1 + intensity*0.1})`);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad; ctx.fillRect(0,0,canvas.width, canvas.height);
      sparks.forEach(s => {s.update(); s.draw(ctx);});
      animId = requestAnimationFrame(animate);
    };
    animate();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={canvasRef} style={{position:'absolute', inset:0, width:'100%', height:'100%', zIndex:-1, opacity:0.8}} />;
};

const CNCCanvas = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return; const ctx = canvas.getContext('2d');
    let animId; let time=0;
    const trails = [];
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', resize); resize();
    const animate = () => {
      time += 0.03;
      ctx.fillStyle = 'rgba(2, 6, 23, 0.2)'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width/2; const cy = canvas.height/2;
      const lx = cx + Math.sin(time*0.8)*cx*0.6;
      const ly = cy + Math.cos(time*0.5)*cy*0.6;
      trails.push({x:lx, y:ly, life:1});
      if(trails.length > 50) trails.shift();
      ctx.beginPath();
      for(let i=0; i<trails.length; i++){
        const t = trails[i]; t.life -= 0.02;
        if(i===0) ctx.moveTo(t.x, t.y); else ctx.lineTo(t.x, t.y);
      }
      ctx.strokeStyle = '#f7931e'; ctx.lineWidth = 4; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(lx, -100); ctx.lineTo(lx, ly);
      ctx.strokeStyle = 'rgba(255, 50, 50, 0.9)'; ctx.lineWidth = 3; ctx.stroke();
      ctx.beginPath(); ctx.arc(lx, ly, 15+Math.random()*10, 0, Math.PI*2);
      ctx.fillStyle = 'rgba(255, 100, 100, 0.6)'; ctx.fill();
      animId = requestAnimationFrame(animate);
    };
    animate();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={canvasRef} style={{position:'absolute', inset:0, width:'100%', height:'100%', zIndex:-1, opacity:0.8}} />;
};

const FilterCanvas = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return; const ctx = canvas.getContext('2d');
    let animId;
    class Dust {
      constructor(w,h){ this.w=w; this.h=h; this.reset(); this.x = Math.random()*w; }
      reset() {
        this.x = 0; this.y = Math.random()*this.h;
        this.vx = Math.random()*3 + 1; this.vy = (Math.random()-0.5)*1;
        this.size = Math.random()*3 + 1; this.clean = false;
      }
      update() {
        this.x += this.vx; this.y += this.vy + Math.sin(this.x*0.02);
        if(!this.clean && this.x > this.w*0.5) { this.clean=true; this.vx *= 2; }
        if(this.x > this.w) this.reset();
      }
      draw(c) {
        c.beginPath(); c.arc(this.x, this.y, this.size, 0, Math.PI*2);
        c.fillStyle = this.clean ? 'rgba(100, 220, 255, 0.8)' : 'rgba(120, 110, 100, 0.6)';
        c.fill();
      }
    }
    const particles=[];
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', resize); resize();
    for(let i=0; i<200; i++) particles.push(new Dust(canvas.width, canvas.height));
    const animate = () => {
      ctx.fillStyle = 'rgba(2, 6, 23, 0.3)'; ctx.fillRect(0,0,canvas.width, canvas.height);
      ctx.beginPath(); ctx.moveTo(canvas.width*0.5, 0); ctx.lineTo(canvas.width*0.5, canvas.height);
      ctx.strokeStyle = 'rgba(100, 255, 100, 0.3)'; ctx.lineWidth = 10; ctx.setLineDash([20,15]); ctx.stroke(); ctx.setLineDash([]);
      particles.forEach(p => {p.update(); p.draw(ctx);});
      animId = requestAnimationFrame(animate);
    };
    animate();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={canvasRef} style={{position:'absolute', inset:0, width:'100%', height:'100%', zIndex:-1, opacity:0.8}} />;
};

/* ─────────────────────────────────────────────
   PARTICLE CANVAS ANIMATION
───────────────────────────────────────────── */
const BlueprintCanvas = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let time = 0
    let scrollPos = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('scroll', () => { scrollPos = window.scrollY })

    const drawGrid = (w, h, offset) => {
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.08)'
      ctx.lineWidth = 1
      const step = 60
      for (let x = -step + (offset % step); x < w; x += step) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke()
      }
      for (let y = -step + ((offset * 0.5) % step); y < h; y += step) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke()
      }
    }

    const drawComponent = (x, y, size, rotation, type) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)
      ctx.strokeStyle = 'rgba(247, 147, 30, 1.15)'
      ctx.lineWidth = 2
      
      if (type === 'gear') {
        const notches = 8
        const radius = size * 0.5
        ctx.beginPath()
        for (let i = 0; i < notches * 2; i++) {
          const r = i % 2 === 0 ? radius : radius * 0.8
          const angle = (Math.PI * 2 * i) / (notches * 2)
          ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r)
        }
        ctx.closePath(); ctx.stroke()
        ctx.beginPath(); ctx.arc(0, 0, radius * 0.3, 0, Math.PI * 2); ctx.stroke()
      } else {
        // Structural bracket
        ctx.beginPath(); ctx.rect(-size/2, -size/2, size, size); ctx.stroke()
        ctx.beginPath(); ctx.moveTo(-size/2, -size/2); ctx.lineTo(size/2, size/2); ctx.stroke()
        ctx.beginPath(); ctx.arc(0, 0, size*0.4, 0, Math.PI*2); ctx.stroke()
      }
      ctx.restore()
    }

    const animate = () => {
      time += 0.01
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)
      
      // Moving Grid Parallax
      drawGrid(w, h, scrollPos * 0.4)

      // Tech Lines
      ctx.setLineDash([10, 20])
      ctx.strokeStyle = 'rgba(247, 147, 30, 0.1)'
      ctx.beginPath()
      ctx.moveTo(0, h * 0.3 + Math.sin(time) * 50)
      ctx.lineTo(w, h * 0.7 + Math.cos(time) * 50)
      ctx.stroke()
      ctx.setLineDash([])

      // Rotating Industrial Icons
      const components = [
        { x: w * 0.1, y: h * 0.2 + (scrollPos * 0.1), s: 80, r: time, t: 'gear' },
        { x: w * 0.85, y: h * 0.7 - (scrollPos * 0.15), s: 120, r: -time * 0.5, t: 'bracket' },
        { x: w * 0.75, y: h * 0.15 + (scrollPos * 0.05), s: 60, r: time * 1.2, t: 'gear' },
      ]
      
      components.forEach(c => drawComponent(c.x, c.y, c.s, c.r, c.t))

      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="blueprint-bg-container">
      <canvas ref={canvasRef} className="blueprint-canvas" />
      <div className="vignette-overlay"></div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   FLOATING ELEMENTS BACKGROUND
───────────────────────────────────────────── */
const FloatingElements = () => {
  return (
    <div className="floating-elements">
      {[...Array(6)].map((_, i) => (
        <div key={i} className={`floating-circle circle-${i + 1}`}></div>
      ))}
    </div>
  )
}

/* ─────────────────────────────────────────────
   HERO SLIDER
───────────────────────────────────────────── */
const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const goToSlide = useCallback((idx) => {
    if (isAnimating || idx === currentSlide) return
    setIsAnimating(true)
    setCurrentSlide(idx)
    setTimeout(() => setIsAnimating(false), 800)
  }, [isAnimating, currentSlide])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % companyData.heroSlides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="hero-slider">
      <BlueprintCanvas />

      {/* Animated geometric shapes */}
      <div className="hero-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
        <div className="tech-line" style={{ top: '20%', animationDelay: '0s' }}></div>
        <div className="tech-line" style={{ top: '50%', animationDelay: '-5s', animationDuration: '20s' }}></div>
        <div className="tech-line" style={{ top: '80%', animationDelay: '-10s' }}></div>
        <div className="hero-grid-lines"></div>
      </div>

      {companyData.heroSlides.map((slide, index) => (
        <div
          key={index}
          className={`slide slide-${index + 1} ${index === currentSlide ? 'active' : ''}`}
        >
          {slide.Component === 'WeldingCanvas' && <WeldingCanvas />}
          {slide.Component === 'CNCCanvas' && <CNCCanvas />}
          {slide.Component === 'FilterCanvas' && <FilterCanvas />}
          <div className="slide-video-overlay" style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(5, 13, 24, 0.3)', zIndex: 0 }}></div>
          <div className="slide-content">
            <div className="slide-badge">
              <span className="badge-dot"></span>
              {slide.badge}
            </div>
            <h1>
              {slide.title}{' '}
              <span className="hero-highlight">{slide.highlight}</span>
            </h1>
            <h2>{slide.subtitle}</h2>
            <p>{slide.description}</p>
            <div className="slide-buttons">
              <a href="#services" className="btn btn-primary">
                <span>Explore Services</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>
              </a>
              <a href="#contact" className="btn btn-outline">
                <span>Get a Quote</span>
              </a>
            </div>

            {/* Stats bar */}
            <div className="hero-stats">
              {companyData.stats.map((stat, i) => (
                <div key={i} className="hero-stat">
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}

      {/* Slide navigation */}
      <div className="slider-controls">
        <div className="slider-indicators">
          {companyData.heroSlides.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>
        <div className="slide-counter">
          <span className="current-num">{String(currentSlide + 1).padStart(2, '0')}</span>
          <span className="divider-slash">/</span>
          <span className="total-num">{String(companyData.heroSlides.length).padStart(2, '0')}</span>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
        <span>Scroll Down</span>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   INTERSECTION OBSERVER HOOK
───────────────────────────────────────────── */
const useScrollReveal = () => {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target) } }),
      { threshold: 0.12 }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

/* ─────────────────────────────────────────────
   MOBILE MENU
───────────────────────────────────────────── */
const MobileMenu = ({ isOpen, onClose }) => (
  <div className={`mobile-menu-overlay ${isOpen ? 'active' : ''}`} onClick={onClose}>
    <div className="mobile-menu" onClick={(e) => e.stopPropagation()}>
      <div className="mobile-menu-header">
        <img src="/eco-logo.jpeg" alt="ECO-WELD" className="mobile-logo-img" />
        <span className="mobile-logo-text">ECO-WELD</span>
        <button className="close-btn" onClick={onClose} aria-label="Close menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6 6 18M6 6l12 12"/>
          </svg>
        </button>
      </div>
      <nav className="mobile-nav">
        {['home', 'about', 'services', 'industries', 'gallery', 'contact'].map((item) => (
          <a
            key={item}
            href={`#${item}`}
            onClick={onClose}
            style={{ textTransform: 'capitalize' }}
          >
            {item === 'services' ? 'Products' : item.charAt(0).toUpperCase() + item.slice(1)}
          </a>
        ))}
      </nav>
      <div className="mobile-menu-footer">
        <p>📞 +91 8097736357</p>
        <p>✉️ admin@eco-weld.com</p>
      </div>
    </div>
  </div>
)

/* ─────────────────────────────────────────────
   MAIN APP
───────────────────────────────────────────── */
function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '', _honey: '' })
  const [formStatus, setFormStatus] = useState({ type: '', message: '' })
  const [formLoading, setFormLoading] = useState(false)

  useScrollReveal()

  // Header scroll effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Active nav link tracking
  useEffect(() => {
    const sections = ['home', 'about', 'services', 'industries', 'gallery', 'contact']
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id) })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus({ type: 'error', message: '⚠️ Please fill in all required fields.' })
      return
    }
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setFormStatus({ type: 'error', message: '⚠️ Please enter a valid email address.' })
      return
    }

    setFormLoading(true)
    setFormStatus({ type: '', message: '' })

    try {
      // Use FormSubmit.co - Simple and effective for static sites
      // Note: First time submission requires email confirmation from the recipient
      const response = await fetch('https://formsubmit.co/ajax/admin@eco-weld.com', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json' 
        },
        body: JSON.stringify({
          ...formData,
          _subject: `🚀 New Eco-Weld Inquiry: ${formData.subject || 'General'}`,
          _template: 'table',
          _captcha: 'false'
        }),
      })

      const data = await response.json()

      if (data.success === 'true' || response.ok) {
        setFormStatus({
          type: 'success',
          message: '✨ Success! Your message has been sent. We will get back to you shortly.',
        })
        setFormData({ name: '', email: '', phone: '', subject: '', message: '', _honey: '' })
        // Clear message after 10 seconds
        setTimeout(() => setFormStatus({ type: '', message: '' }), 10000)
      } else {
        throw new Error('Submission failed')
      }
    } catch (err) {
      console.error('Form error:', err)
      setFormStatus({
        type: 'error',
        message: '❌ Oops! Something went wrong. Please try again or email us directly.',
      })
    } finally {
      setFormLoading(false)
    }
  }

  const navLinks = [
    { href: '#home', label: 'Home', id: 'home' },
    { href: '#about', label: 'About', id: 'about' },
    { href: '#services', label: 'Products', id: 'services' },
    { href: '#industries', label: 'Industries', id: 'industries' },
    { href: '#gallery', label: 'Gallery', id: 'gallery' },
    { href: '#contact', label: 'Contact', id: 'contact' },
  ]

  return (
    <div className="app">
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      {/* ── HEADER ── */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-inner">
          <a href="#home" className="logo">
            <img src="/eco-logo.jpeg" alt="ECO-WELD Logo" className="logo-img" />
            <div className="logo-text">
              <span className="logo-name">ECO-WELD</span>
              <span className="logo-sub">GLOBAL EQUIPMENTS LLP</span>
            </div>
          </a>

          <nav className="nav" role="navigation" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a href="#contact" className="header-cta btn btn-primary-sm">
            Get Quote
          </a>

          <button
            className={`mobile-menu-btn ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* ── HERO ── */}
      <section id="home" className="hero">
        <HeroSlider />
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="about section-padding">
        <div className="container">
          <div className="section-badge reveal">About Us</div>
          <h2 className="section-title reveal">Engineering Strength, <span className="text-orange">Fabricating Excellence</span></h2>
          <p className="section-subtitle reveal">A legacy of precision manufacturing and industrial innovation</p>

          <div className="about-grid">
            <div className="about-image-col reveal">
              <div className="about-img-wrapper">
                <img
                  src={imageUrls.fabrication}
                  alt="ECO-WELD Manufacturing Facility"
                  className="about-img"
                />
                <div className="about-badge-card">
                  <span className="abc-num">15+</span>
                  <span className="abc-label">Years of Excellence</span>
                </div>
              </div>
            </div>

            <div className="about-text-col reveal">
              {companyData.about.split('\n\n').map((para, i) => (
                <p key={i} className="about-para">{para}</p>
              ))}

              <div className="vm-grid">
                <div className="vm-card">
                  <div className="vm-icon">🎯</div>
                  <h4>Our Vision</h4>
                  <p>{companyData.vision}</p>
                </div>
                <div className="vm-card">
                  <div className="vm-icon">🚀</div>
                  <h4>Our Mission</h4>
                  <p>{companyData.mission}</p>
                </div>
              </div>

              <div className="strength-cards">
                {companyData.strengths.map((s, i) => (
                  <div key={i} className="strength-chip">
                    <span>{s.icon}</span>
                    <span>{s.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="why-us-section">
            <h3 className="sub-section-title reveal">Why Choose Eco-Weld?</h3>
            <div className="why-grid">
              {companyData.whyChooseUs.map((item, i) => (
                <div key={i} className="why-card reveal" style={{ animationDelay: `${i * 0.08}s` }}>
                  <div className="why-icon">{item.icon}</div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="services section-padding">
        <FloatingElements />
        <div className="services-bg-pattern"></div>
        <div className="container">
          <div className="section-badge light reveal">Our Products</div>
          <h2 className="section-title light reveal">Products &amp; <span className="text-orange">Services</span></h2>
          <p className="section-subtitle light reveal">Comprehensive fabrication solutions for all your industrial needs</p>

          <div className="services-grid">
            {companyData.services.map((service, i) => (
              <div key={i} className="service-card reveal" style={{ animationDelay: `${i * 0.07}s` }}>
                <div className="service-card-top">
                  <div className="service-icon-wrap">
                    <span className="service-icon">{service.icon}</span>
                  </div>
                  <h3>{service.name}</h3>
                </div>
                <p>{service.description}</p>
                <ul className="service-features">
                  {service.features.map((f, fi) => (
                    <li key={fi}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f7931e" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="specialization-banner reveal">
            <div className="spec-content">
              <h3>Specialized in All Types of Fabrication</h3>
              <p>
                We manufacture all types of fabrication items including Pressure Vessels, Reactors, Dryers,
                Air Receiver Tanks, Absorber Tanks, ESP &amp; BAGFILTER items, Dust Collectors, and all heavy
                fabrication works. We also provide CNC plasma cutting in SS, Alloy Steel, and Aluminum.
              </p>
            </div>
            <a href="#contact" className="btn btn-primary spec-btn">Request a Quote</a>
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES ── */}
      <section id="industries" className="industries section-padding">
        <div className="container">
          <div className="section-badge reveal">Sectors</div>
          <h2 className="section-title reveal">Industries We <span className="text-orange">Serve</span></h2>
          <p className="section-subtitle reveal">Trusted manufacturing partner across diverse industrial sectors</p>

          <div className="industries-grid">
            {companyData.industriesServed.map((industry, i) => (
              <div key={i} className="industry-card reveal" style={{ animationDelay: `${i * 0.09}s` }}>
                <div className="industry-icon">{industry.icon}</div>
                <h3>{industry.name}</h3>
                <p>{industry.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" className="gallery section-padding">
        <div className="container">
          <div className="section-badge light reveal">Portfolio</div>
          <h2 className="section-title light reveal">Our Products <span className="text-orange">Gallery</span></h2>
          <p className="section-subtitle light reveal">Showcase of our precision fabrication work and industrial solutions</p>

          <div className="gallery-grid">
            {[
              { img: imageUrls.pressureVessel, icon: '🏗️', title: 'Pressure Vessels', desc: 'High-strength pressure vessels for industrial applications' },
              { img: imageUrls.reactor, icon: '⚗️', title: 'Reactors & Dryers', desc: 'Industrial reactors for chemical and process industries' },
              { img: imageUrls.esp, icon: '🔷', title: 'ESP Structures', desc: 'Electrostatic precipitator structures and components' },
              { img: imageUrls.bagfilter, icon: '🔍', title: 'Bag Filter Systems', desc: 'Hoppers, dampers and dust collection systems' },
              { img: imageUrls.cnc, icon: '⚡', title: 'CNC Plasma Cutting', desc: 'Precision cutting for SS, Alloy Steel and Aluminum' },
              { img: imageUrls.fabrication, icon: '🔧', title: 'Heavy Fabrication', desc: 'Large-scale structural fabrication projects' },
            ].map((item, i) => (
              <div 
                key={i} 
                className="gallery-item reveal" 
                style={{ 
                  animationDelay: `${i * 0.07}s`,
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.5)), url(${item.img})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="gallery-overlay">
                  <div className="gallery-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section className="certifications section-padding">
        <div className="container">
          <div className="section-badge reveal">Quality</div>
          <h2 className="section-title reveal">Our <span className="text-orange">Certifications</span></h2>
          <p className="section-subtitle reveal">Internationally recognized certifications for quality and excellence</p>

          <div className="cert-grid">
            {companyData.certificates.map((cert, i) => (
              <div key={i} className="cert-card reveal" style={{ '--cert-color': cert.color }}>
                <div className="cert-icon">{cert.icon}</div>
                <h3>{cert.name}</h3>
                <p>{cert.details}</p>
                {cert.validity && <span className="cert-badge">{cert.validity}</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="contact section-padding">
        <div className="contact-bg"></div>
        <div className="container">
          <div className="section-badge light reveal">Contact Us</div>
          <h2 className="section-title light reveal">Get In <span className="text-orange">Touch</span></h2>
          <p className="section-subtitle light reveal">Ready to start your project? Let's discuss your requirements.</p>

          <div className="contact-grid">
            {/* Info side */}
            <div className="contact-info-col reveal">
              <h3 className="contact-info-title">Contact Information</h3>
              <p className="contact-info-sub">Reach out to us through any of these channels</p>

              <div className="contact-items">
                <div className="contact-item">
                  <div className="contact-item-icon">📍</div>
                  <div>
                    <h4>Address</h4>
                    <p>{companyData.contact.address}</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-item-icon">📞</div>
                  <div>
                    <h4>Phone</h4>
                    {companyData.contact.phone.map((p, i) => (
                      <p key={i}><a href={`tel:${p.replace(/\s/g, '')}`}>{p}</a></p>
                    ))}
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-item-icon">📧</div>
                  <div>
                    <h4>Email</h4>
                    <p><a href={`mailto:${companyData.contact.email}`}>{companyData.contact.email}</a></p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-item-icon">🗺️</div>
                  <div>
                    <h4>Location</h4>
                    <p>
                      <a href={companyData.contact.mapLink} target="_blank" rel="noopener noreferrer">
                        View on Google Maps →
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="working-hours">
                <h4>⏰ Working Hours</h4>
                <p>Mon – Sat: 9:00 AM – 7:00 PM</p>
                <p>Sunday: By Appointment</p>
              </div>
            </div>

            {/* Form side */}
            <div className="contact-form-col reveal">
              <div className="contact-form-card">
                <h3>Send Us a Message</h3>
                <p>Fill in the form and we'll respond within 24 hours</p>

                {formStatus.message && (
                  <div className={`form-status ${formStatus.type}`} role="alert">
                    {formStatus.message}
                  </div>
                )}

                <form onSubmit={handleFormSubmit} noValidate>
                  {/* Honeypot field for spam protection */}
                  <input 
                    type="text" 
                    name="_honey" 
                    value={formData._honey} 
                    onChange={handleFormChange} 
                    style={{ display: 'none' }} 
                  />
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name <span className="required">*</span></label>
                      <input
                        id="name"
                        type="text"
                        name="name"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={handleFormChange}
                        required
                        disabled={formLoading}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email Address <span className="required">*</span></label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleFormChange}
                        required
                        disabled={formLoading}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number</label>
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        placeholder="+91 XXXXX XXXXX"
                        value={formData.phone}
                        onChange={handleFormChange}
                        disabled={formLoading}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="subject">Subject</label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleFormChange}
                        disabled={formLoading}
                      >
                        <option value="">Select a subject</option>
                        <option value="Pressure Vessel Inquiry">Pressure Vessel</option>
                        <option value="Reactor Inquiry">Reactor</option>
                        <option value="CNC Plasma Cutting">CNC Plasma Cutting</option>
                        <option value="ESP / Bag Filter">ESP / Bag Filter</option>
                        <option value="Heavy Fabrication">Heavy Fabrication</option>
                        <option value="General Inquiry">General Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Project Details <span className="required">*</span></label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      placeholder="Describe your project requirements, dimensions, materials, quantity, etc."
                      value={formData.message}
                      onChange={handleFormChange}
                      required
                      disabled={formLoading}
                    ></textarea>
                  </div>

                  <button type="submit" className="btn-submit" disabled={formLoading}>
                    {formLoading ? (
                      <>
                        <span className="spinner"></span>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Inquiry
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-logo">
                <img src="/eco-logo.jpeg" alt="ECO-WELD" className="footer-logo-img" />
                <div>
                  <div className="footer-logo-name">ECO-WELD</div>
                  <div className="footer-logo-sub">GLOBAL EQUIPMENTS LLP</div>
                </div>
              </div>
              <p>{companyData.tagline}</p>
              <div className="footer-certs">
                <span className="footer-cert-tag">🏆 ISO 9001:2015</span>
                <span className="footer-cert-tag">♻️ ZED Certified</span>
              </div>
            </div>

            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul>
                {['home', 'about', 'services', 'industries', 'gallery', 'contact'].map((id) => (
                  <li key={id}>
                    <a href={`#${id}`}>{id === 'services' ? 'Products' : id.charAt(0).toUpperCase() + id.slice(1)}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4>Products</h4>
              <ul>
                {['Pressure Vessels', 'Reactors & Dryers', 'Air Receiver Tanks', 'ESP Structures', 'Bag Filters', 'CNC Plasma Cutting'].map((p) => (
                  <li key={p}><a href="#services">{p}</a></li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4>Contact</h4>
              <div className="footer-contact">
                <p>📍 {companyData.contact.address}</p>
                <p>📞 <a href={`tel:${companyData.contact.phone[0].replace(/\s/g, '')}`}>{companyData.contact.phone[0]}</a></p>
                <p>📞 <a href={`tel:${companyData.contact.phone[1].replace(/\s/g, '')}`}>{companyData.contact.phone[1]}</a></p>
                <p>✉️ <a href={`mailto:${companyData.contact.email}`}>{companyData.contact.email}</a></p>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2025 {companyData.name}. All rights reserved.</p>
            <p>Designed with ❤️ for industrial excellence</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
