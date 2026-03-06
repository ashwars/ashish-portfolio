import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Linkedin, 
  Mail, 
  MapPin, 
  TrendingUp,
  Users,
  Award,
  BarChart3,
  Factory,
  Truck,
  Database,
  GraduationCap,
  Briefcase,
  Target
} from 'lucide-react';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const frameworkRef = useRef<HTMLDivElement>(null);
  const experienceRef = useRef<HTMLDivElement>(null);
  const educationRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  // Custom cursor
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: 'power2.out'
      });
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  // Hero animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance animation
      gsap.from('.hero-name', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.3
      });

      gsap.from('.hero-title', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.6
      });

      gsap.from('.hero-desc', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.8
      });

      gsap.from('.hero-image', {
        clipPath: 'inset(100% 0 0 0)',
        duration: 1.5,
        ease: 'power3.inOut',
        delay: 0.2
      });

      gsap.from('.hero-stats', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: 1
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Scroll-triggered animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // About section
      gsap.from('.about-content', {
        scrollTrigger: {
          trigger: aboutRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        x: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });

      gsap.from('.about-image', {
        scrollTrigger: {
          trigger: aboutRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });

      // Experience section
      gsap.from('.experience-content', {
        scrollTrigger: {
          trigger: experienceRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });

      gsap.from('.experience-image', {
        scrollTrigger: {
          trigger: experienceRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        x: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });

      gsap.from('.experience-item', {
        scrollTrigger: {
          trigger: '.experience-list',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
      });

      // Education section
      gsap.from('.education-content', {
        scrollTrigger: {
          trigger: educationRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        x: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });

      gsap.from('.education-image', {
        scrollTrigger: {
          trigger: educationRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });

      // Skills section
      gsap.from('.skills-content', {
        scrollTrigger: {
          trigger: skillsRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });

      gsap.from('.skills-image', {
        scrollTrigger: {
          trigger: skillsRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        x: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });

      gsap.from('.skill-card', {
        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out'
      });

      // Contact section
      gsap.from('.contact-content', {
        scrollTrigger: {
          trigger: contactRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });
    });

    return () => ctx.revert();
  }, []);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative">
      {/* Custom Cursor */}
      <div ref={cursorRef} className="custom-cursor hidden lg:block" />

      {/* Hero Section */}
      <section ref={heroRef} className="section-container bg-[#0A0A0A]">
        <div className="split-layout">
          {/* Image Side */}
          <div className="image-side order-2 lg:order-1">
            <div className="hero-image absolute inset-0">
              <img 
                src="/images/hero-portrait.jpg" 
                alt="Ashish Singh Panwar"
                className="w-full h-full object-cover grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-transparent to-transparent lg:opacity-60" />
            </div>
          </div>

          {/* Content Side */}
          <div className="content-side order-1 lg:order-2 relative z-10">
            <div className="max-w-xl">
              <p className="label-text mb-4">Supply Chain & Operations Leader</p>
              <h1 className="hero-name heading-xl text-white mb-4">
                Ashish Singh<br />
                <span className="text-gradient-gold">Panwar</span>
              </h1>
              <p className="hero-title text-xl md:text-2xl text-[#888888] mb-6">I architect high-performance distribution systems that unlock margin.</p>
              <p className="hero-desc body-text mb-8">
                I lead end-to-end operational transformation across warehouse, packaging, inbound/outbound, and returns.
                My work blends process engineering, automation strategy, and financial modeling to deliver measurable throughput gains and P&L impact.
              </p>

              {/* Stats */}
              <div className="hero-stats grid grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <p className="text-3xl md:text-4xl font-semibold text-gold">$33.5M</p>
                  <p className="text-sm text-[#888888]">Annual Recovery</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl md:text-4xl font-semibold text-gold">$3.2M</p>
                  <p className="text-sm text-[#888888]">Annual Savings</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl md:text-4xl font-semibold text-gold">134→256</p>
                  <p className="text-sm text-[#888888]">PPH Throughput</p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => scrollToSection(frameworkRef)}
                  className="px-8 py-3 bg-gold text-[#0A0A0A] font-medium rounded hover:bg-[#E5C76B] transition-colors"
                >
                  View Framework
                </button>
                <button 
                  onClick={() => scrollToSection(experienceRef)}
                  className="px-8 py-3 border border-[#333333] text-white rounded hover:border-gold transition-colors"
                >
                  View Experience
                </button>
                <button 
                  onClick={() => scrollToSection(contactRef)}
                  className="px-8 py-3 border border-[#333333] text-white rounded hover:border-gold transition-colors"
                >
                  Strategic Collaboration
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator hidden lg:flex">
          <span className="text-xs text-[#888888] uppercase tracking-widest">Scroll</span>
        </div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className="section-container bg-[#0A0A0A]">
        <div className="split-layout">
          {/* Image Side */}
          <div className="image-side about-image">
            <img 
              src="/images/about-bg.jpg" 
              alt="Supply Chain Operations"
              className="w-full h-full object-cover grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#0A0A0A] via-transparent to-transparent" />
          </div>

          {/* Content Side */}
          <div className="content-side about-content">
            <div className="max-w-xl">
              <p className="label-text mb-4">About Me</p>
              <h2 className="heading-lg text-white mb-6">
                Operational excellence is not an initiative. It’s a <span className="text-gradient-gold">system</span>.
              </h2>
              <div className="space-y-4 body-text">
                <p>
                  Most distribution networks don’t struggle because teams aren’t working hard.
                  They struggle because constraints are invisible, systems are fragmented, and decisions move too slowly.
                </p>
                <p>
                  I build measurable, repeatable performance systems.
                  My work blends industrial engineering, automation strategy, and financial modeling to turn operational friction into durable margin expansion.
                </p>
                <p>
                  Today, I operate in a critical role within distribution operations at Tenneco (DRiV), partnering across Finance, IT, Procurement, and Operations to execute high-impact change.
                  Previously, I was selected as a Graduate Teaching Assistant at USC Marshall School of Business, evaluating analytical work and supporting quantitative operations curriculum.
                </p>
              </div>

              {/* Key Highlights */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#111111] border border-[#333333] flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-gold" />
                  </div>
                  <span className="text-sm text-[#888888]">P&L Optimization</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#111111] border border-[#333333] flex items-center justify-center">
                    <Users className="w-5 h-5 text-gold" />
                  </div>
                  <span className="text-sm text-[#888888]">Cross-functional Leadership</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#111111] border border-[#333333] flex items-center justify-center">
                    <Database className="w-5 h-5 text-gold" />
                  </div>
                  <span className="text-sm text-[#888888]">Data-Driven Decisions</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#111111] border border-[#333333] flex items-center justify-center">
                    <Factory className="w-5 h-5 text-gold" />
                  </div>
                  <span className="text-sm text-[#888888]">Lean Operations</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Framework Section */}
      <section ref={frameworkRef} className="section-container bg-[#0A0A0A]">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <p className="label-text mb-4">My Operating Framework</p>
          <h2 className="heading-lg text-white mb-8">
            A repeatable system for <span className="text-gradient-gold">throughput</span>, cost, and execution
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                title: 'Diagnose the Constraint',
                desc: 'Blend analytics with on-floor observation to isolate the real bottleneck.',
                icon: <Target className="w-5 h-5 text-gold" />
              },
              {
                title: 'Model the Financial Case',
                desc: 'Quantify ROI, risk, payback, and tradeoffs before execution.',
                icon: <BarChart3 className="w-5 h-5 text-gold" />
              },
              {
                title: 'Engineer the Redesign',
                desc: 'Rebuild workflows, layout, and automation around the constraint.',
                icon: <Factory className="w-5 h-5 text-gold" />
              },
              {
                title: 'Execute Cross-Functionally',
                desc: 'Align Finance, IT, Procurement, and Ops for controlled deployment.',
                icon: <Users className="w-5 h-5 text-gold" />
              },
              {
                title: 'Institutionalize Performance',
                desc: 'Lock gains with KPIs, dashboards, standard work, and training.',
                icon: <Database className="w-5 h-5 text-gold" />
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-[#111111] border border-[#333333] rounded-lg p-6">
                <div className="w-10 h-10 rounded-full bg-[#0A0A0A] border border-gold flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-[#888888]">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-[#0F0F0F] border border-[#333333] rounded-lg p-6">
            <p className="text-white font-semibold mb-2">Point of view</p>
            <p className="text-[#888888]">
              Automation should reduce complexity, not create it. Visibility beats heroics. If it isn’t measurable weekly, it won’t improve sustainably.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section ref={experienceRef} className="section-container bg-[#0A0A0A]">
        <div className="split-layout">
          {/* Content Side */}
          <div className="content-side experience-content order-2 lg:order-1">
            <div className="max-w-xl">
              <p className="label-text mb-4">Professional Journey</p>
              <h2 className="heading-lg text-white mb-8">
                <span className="text-gradient-gold">Experience</span> & Achievements
              </h2>

              <div className="experience-list">
                {/* Tenneco */}
                <div className="experience-item">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-white">Industrial Engineer</h3>
                    <span className="text-gold">|</span>
                    <span className="text-[#888888]">Tenneco (DRiV)</span>
                  </div>
                  <p className="text-sm text-gold mb-2">May 2024 - Present · Chicago, IL</p>
                  <div className="space-y-3 body-text text-sm">
                    <p>
                      Lead high-impact operational transformation across warehouse, packaging, inbound/outbound, and returns within a national distribution network.
                      Operate in a critical function influencing margin performance, service levels, and operational continuity.
                    </p>
                    <ul className="list-disc pl-5 space-y-1 text-[#888888]">
                      <li><span className="text-white">$33.5M</span> annual recovery through returns automation and inventory disposition redesign</li>
                      <li><span className="text-white">$3.2M</span> annual savings via productivity-driven cost-per-piece optimization</li>
                      <li>Packaging throughput improved from <span className="text-white">134 → 256 PPH</span> through workflow redesign and automation integration</li>
                      <li>Freight strategy improvements reduced LTL reliance by <span className="text-white">60%</span> through consolidation and FTL prioritization</li>
                    </ul>
                  </div>
                </div>

                {/* USC Marshall */}
                <div className="experience-item">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-white">Graduate Teaching Assistant</h3>
                    <span className="text-gold">|</span>
                    <span className="text-[#888888]">USC Marshall School of Business</span>
                  </div>
                  <p className="text-sm text-gold mb-2">May 2023 - Aug 2024 · Los Angeles, CA</p>
                  <p className="body-text text-sm">
                    Selected to evaluate student analytical work and provide technical judgment across supply chain and operations coursework.
                    Supported quantitative curriculum delivery and coached students on forecasting, network design, and inventory optimization models.
                  </p>
                </div>

                {/* Prithviraj Industries */}
                <div className="experience-item">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-white">Operations Executive</h3>
                    <span className="text-gold">|</span>
                    <span className="text-[#888888]">Prithviraj Industries</span>
                  </div>
                  <p className="text-sm text-gold mb-2">Jan 2021 - Jul 2022</p>
                  <p className="body-text text-sm">
                    Reduced inventory carrying costs by 10% via SAP ERP optimization. Managed end-to-end 
                    supply chain operations including sourcing, procurement, and production planning. 
                    Implemented supplier scorecards and led lean manufacturing initiatives using Six Sigma, 
                    5S, and Kaizen methodologies.
                  </p>
                </div>

                {/* ElectroMech */}
                <div className="experience-item">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-white">Sales & Operations Planning Engineer</h3>
                    <span className="text-gold">|</span>
                    <span className="text-[#888888]">ElectroMech Material Handling Systems</span>
                  </div>
                  <p className="text-sm text-gold mb-2">Jul 2019 - Oct 2020 · Pune, India</p>
                  <p className="body-text text-sm">
                    Led North India sales strategy achieving 150% target. Implemented S&OP process aligning 
                    sales, marketing, and operations. Built KPI dashboards in Tableau and oversaw CRM/ERP 
                    implementation. Improved customer NPS by 0.7 through process optimization.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Image Side */}
          <div className="image-side experience-image order-1 lg:order-2">
            <img 
              src="/images/experience-bg.jpg" 
              alt="Leadership"
              className="w-full h-full object-cover grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section ref={educationRef} className="section-container bg-[#0A0A0A]">
        <div className="split-layout">
          {/* Image Side */}
          <div className="image-side education-image">
            <img 
              src="/images/education-bg.jpg" 
              alt="Education"
              className="w-full h-full object-cover grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#0A0A0A] via-transparent to-transparent" />
          </div>

          {/* Content Side */}
          <div className="content-side education-content">
            <div className="max-w-xl">
              <p className="label-text mb-4">Academic Foundation</p>
              <h2 className="heading-lg text-white mb-8">
                Education & <span className="text-gradient-gold">Certifications</span>
              </h2>

              {/* Education */}
              <div className="space-y-6 mb-10">
                <div className="bg-[#111111] border border-[#333333] rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#0A0A0A] border border-gold flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">Master's in Engineering Management</h3>
                      <p className="text-gold">University of Southern California</p>
                      <p className="text-sm text-[#888888] mt-1">Phi Kappa Phi Honor Society</p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#111111] border border-[#333333] rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#0A0A0A] border border-gold flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">Graduate Certificate in Optimization & Supply Chain Management</h3>
                      <p className="text-gold">USC Marshall School of Business</p>
                      <p className="text-sm text-[#888888] mt-1">Issued May 2024</p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#111111] border border-[#333333] rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#0A0A0A] border border-gold flex items-center justify-center flex-shrink-0">
                      <Briefcase className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">Bachelor of Technology - Mechanical Engineering</h3>
                      <p className="text-gold">Bharati Vidyapeeth</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Certifications */}
              <h3 className="text-lg font-semibold text-white mb-4">Professional Certifications</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-gold" />
                  <span className="text-sm text-[#888888]">Six Sigma Black Belt</span>
                </div>
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-gold" />
                  <span className="text-sm text-[#888888]">Six Sigma Green Belt</span>
                </div>
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-gold" />
                  <span className="text-sm text-[#888888]">SAP ERP / S/4HANA</span>
                </div>
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-gold" />
                  <span className="text-sm text-[#888888]">Project Management</span>
                </div>
                <div className="flex items-center gap-2">
                  <Factory className="w-4 h-4 text-gold" />
                  <span className="text-sm text-[#888888]">Lean Six Sigma</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-gold" />
                  <span className="text-sm text-[#888888]">Operational Excellence</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section ref={skillsRef} className="section-container bg-[#0A0A0A]">
        <div className="split-layout">
          {/* Content Side */}
          <div className="content-side skills-content order-2 lg:order-1">
            <div className="max-w-xl">
              <p className="label-text mb-4">Expertise</p>
              <h2 className="heading-lg text-white mb-8">
                Skills & <span className="text-gradient-gold">Capabilities</span>
              </h2>

              <div className="skills-grid grid grid-cols-2 gap-4">
                {/* Strategy */}
                <div className="skill-card">
                  <div className="w-10 h-10 rounded-full bg-[#0A0A0A] border border-gold flex items-center justify-center mb-3">
                    <Target className="w-5 h-5 text-gold" />
                  </div>
                  <h3 className="text-white font-medium mb-2">Strategy</h3>
                  <ul className="text-sm text-[#888888] space-y-1">
                    <li>Supply Chain Optimization</li>
                    <li>S&OP Process Design</li>
                    <li>Network Optimization</li>
                    <li>Lean Operations</li>
                  </ul>
                </div>

                {/* Tools */}
                <div className="skill-card">
                  <div className="w-10 h-10 rounded-full bg-[#0A0A0A] border border-gold flex items-center justify-center mb-3">
                    <Database className="w-5 h-5 text-gold" />
                  </div>
                  <h3 className="text-white font-medium mb-2">Tools</h3>
                  <ul className="text-sm text-[#888888] space-y-1">
                    <li>SAP ERP / S/4HANA</li>
                    <li>Tableau</li>
                    <li>Excel / VBA</li>
                    <li>Analytical Solver</li>
                  </ul>
                </div>

                {/* Analytics */}
                <div className="skill-card">
                  <div className="w-10 h-10 rounded-full bg-[#0A0A0A] border border-gold flex items-center justify-center mb-3">
                    <BarChart3 className="w-5 h-5 text-gold" />
                  </div>
                  <h3 className="text-white font-medium mb-2">Analytics</h3>
                  <ul className="text-sm text-[#888888] space-y-1">
                    <li>Demand Forecasting</li>
                    <li>Inventory Optimization</li>
                    <li>Data Visualization</li>
                    <li>MRP / Production Planning</li>
                  </ul>
                </div>

                {/* Leadership */}
                <div className="skill-card">
                  <div className="w-10 h-10 rounded-full bg-[#0A0A0A] border border-gold flex items-center justify-center mb-3">
                    <Users className="w-5 h-5 text-gold" />
                  </div>
                  <h3 className="text-white font-medium mb-2">Leadership</h3>
                  <ul className="text-sm text-[#888888] space-y-1">
                    <li>Cross-functional Teams</li>
                    <li>P&L Management</li>
                    <li>Stakeholder Engagement</li>
                    <li>Change Management</li>
                  </ul>
                </div>

                {/* Operations */}
                <div className="skill-card">
                  <div className="w-10 h-10 rounded-full bg-[#0A0A0A] border border-gold flex items-center justify-center mb-3">
                    <Factory className="w-5 h-5 text-gold" />
                  </div>
                  <h3 className="text-white font-medium mb-2">Operations</h3>
                  <ul className="text-sm text-[#888888] space-y-1">
                    <li>Warehouse Slotting</li>
                    <li>Route Planning</li>
                    <li>Quality Systems</li>
                    <li>Continuous Improvement</li>
                  </ul>
                </div>

                {/* Supply Chain */}
                <div className="skill-card">
                  <div className="w-10 h-10 rounded-full bg-[#0A0A0A] border border-gold flex items-center justify-center mb-3">
                    <Truck className="w-5 h-5 text-gold" />
                  </div>
                  <h3 className="text-white font-medium mb-2">Supply Chain</h3>
                  <ul className="text-sm text-[#888888] space-y-1">
                    <li>Procurement</li>
                    <li>Supplier Management</li>
                    <li>Distribution Planning</li>
                    <li>Logistics Management</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Image Side */}
          <div className="image-side skills-image order-1 lg:order-2">
            <img 
              src="/images/skills-bg.jpg" 
              alt="Technology & Analytics"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} className="section-container bg-[#0A0A0A] flex items-center justify-center">
        <div className="contact-content text-center max-w-2xl px-8">
          <p className="label-text mb-4">Let's Connect</p>
          <h2 className="heading-lg text-white mb-6">
            Ready to <span className="text-gradient-gold">Transform</span> Your Operations?
          </h2>
          <p className="body-text mb-10">
            Interested in optimizing your supply chain and driving measurable P&L impact? 
            Let's discuss how data-driven strategies and operational excellence can transform your business.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10">
            <a 
              href="mailto:ashish.panwar@usc.edu"
              className="flex items-center gap-3 px-6 py-3 bg-[#111111] border border-[#333333] rounded-lg hover:border-gold transition-colors"
            >
              <Mail className="w-5 h-5 text-gold" />
              <span className="text-white">ashish.panwar@usc.edu</span>
            </a>
            <a 
              href="https://linkedin.com/in/ashishpanwar"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 bg-[#111111] border border-[#333333] rounded-lg hover:border-gold transition-colors"
            >
              <Linkedin className="w-5 h-5 text-gold" />
              <span className="text-white">LinkedIn Profile</span>
            </a>
          </div>

          <div className="flex items-center justify-center gap-2 text-[#888888]">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">Chicago, Illinois, United States</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A0A0A] border-t border-[#333333] py-8">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#888888] text-sm">
            © 2025 Ashish Singh Panwar. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="mailto:ashish.panwar@usc.edu" className="text-[#888888] hover:text-gold transition-colors">
              <Mail className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com/in/ashishpanwar" target="_blank" rel="noopener noreferrer" className="text-[#888888] hover:text-gold transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
