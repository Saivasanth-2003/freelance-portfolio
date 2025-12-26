import React, { useRef, useEffect, useMemo, useCallback, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  FiCode,
  FiZap,
  FiTrendingUp,
  FiShield,
  FiStar,
  FiArrowRight,
  FiCheckCircle,
  FiAlertTriangle,
  FiClock,
  FiUserX,
  FiSmartphone,
  FiBarChart2,
  FiSmile,
  FiArrowDown,
  FiCloud,
  FiLock, 
  FiUsers,
  FiDatabase
} from 'react-icons/fi';

import disconnected from '../../assets/images/system.png';
import outdated from '../../assets/images/outdated.png';
import artificial from '../../assets/images/artificial-intelligence.png';
import loosingcustomers from '../../assets/images/service.png';
import solution from '../../assets/images/mark.png'
import problem from '../../assets/images/risk.png'
import code from "../../assets/images/web-development.png"
import deploy from "../../assets/images/rocket.png"
import design from "../../assets/images/palette.png"
import testing from "../../assets/images/standards.png"
import planning from "../../assets/images/planning.png"

import './Home.scss';

// Memoized data outside component to prevent re-creation
const TECH_STACK = [
  { name: 'React', icon: <FiCode /> },
  { name: 'Node.js', icon: <FiCloud /> },
  { name: 'Python', icon: <FiZap /> },
  { name: 'AWS', icon: <FiCloud /> },
  { name: 'MongoDB', icon: <FiDatabase /> },
  { name: 'PostgreSQL', icon: <FiDatabase /> },
  { name: 'Docker', icon: <FiLock /> },
  { name: 'Kubernetes', icon: <FiUsers /> },
  { name: 'GraphQL', icon: <FiBarChart2 /> },
  { name: 'TypeScript', icon: <FiCode /> },
  { name: 'Next.js', icon: <FiTrendingUp /> },
  { name: 'Firebase', icon: <FiZap /> }
];

const SERVICES = [
  {
    icon: <FiCode />,
     title: 'Full-Stack Development',
    description: 'Custom web applications built with modern technologies like React, Node.js, and cloud infrastructure.',
    bgImage: 'webdevelopment.avif'
  },
  {
    icon: <FiZap />, title: 'AI-Powered Automation',
    bgImage: 'Artificial_intelligence_f.jpg',
    description: 'Intelligent automation solutions that streamline processes and boost productivity by 10x.'
  },
  {
    icon: <FiTrendingUp />, title: 'Digital Transformation',
    bgImage:'digitalmarketing.jpeg',
    description: 'Complete digital ecosystem creation from concept to deployment with ongoing support.'
  },
  {
    icon: <FiShield />, title: 'Low-Code Solutions',
    bgImage:'No-code.jpg',
    description: 'Rapid development using cutting-edge low-code platforms for faster time-to-market.'
  }
];

const TESTIMONIALS = [
  {
    name: 'Sarah Johnson', role: 'Restaurant Owner', company: 'Fresh Bites Cafe',
    content: 'Our online ordering system increased sales by 40% in the first month. The automation features saved us 15 hours per week!', rating: 5
  },
  {
    name: 'Mike Chen', role: 'Photographer', company: 'Chen Studios',
    content: 'The portfolio website transformed my business. I now get 3x more inquiries and my booking process is completely automated.', rating: 5
  },
  {
    name: 'Lisa Rodriguez', role: 'Startup Founder', company: 'TechFlow Solutions',
    content: 'From idea to MVP in 3 weeks! The team delivered exactly what we needed to launch and scale our platform.', rating: 5
  }
];

const WHY_DIGITALIZE = [
  {
    icon: <img src={loosingcustomers} alt="loosing customers"  width={50}/>, 
    title: 'Losing Customers',
    problem: 'Traditional businesses lose customers to more tech-savvy competitors.',
    solution: 'A modern digital presence helps you win back and retain customers.'
  },
  {
    icon: <img src={artificial} alt="Wasted Time" width={50} />, 
    title: 'Wasted Time',
    problem: 'Manual processes waste valuable time and money.',
    solution: 'AI-powered automation streamlines your workflow and saves hours every week.'
  },
  {
    icon: <img src={outdated} alt="outdated website" width={50}/>, 
    title: 'Outdated Website',
    problem: 'An old, non-responsive website fails to convert visitors.',
    solution: 'A responsive, high-converting site turns visitors into loyal customers.'
  },
  {
    icon: <img src={disconnected} alt="disconnected system" width={50} />,
    title: 'Disconnected Systems',
    problem: 'Dealing with multiple vendors and platforms is a headache.',
    solution: 'A unified digital ecosystem simplifies everything and boosts efficiency.'
  }
];

const TRANSFORMATION_STEPS = [
  {
    icon: <FiBarChart2 />,
    label: 'Audit',
    desc: 'We analyze your current business processes and digital presence.'
  },
  {
    icon: <FiCloud />,
    label: 'Strategy',
    desc: 'We design a custom digital transformation roadmap.'
  },
  {
    icon: <FiZap />,
    label: 'Build',
    desc: 'We rapidly develop and deploy your new digital ecosystem.'
  },
  {
    icon: <FiSmile />,
    label: 'Grow',
    desc: 'We optimize, automate, and scale your business for the future.'
  }
];

// Optimized animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0 }
};

const fadeInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0 }
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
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
const developmentProcess = [
  {
    step: "01",
    title: "Discovery & Planning",
    description: "Understanding your requirements, goals, and target audience. Creating detailed project specifications and timelines.",
    icon: <img src={planning} alt="planning" style={{ width: "50px", height: "50px" }}/>
  },
  {
    step: "02", 
    title: "Design & Prototyping",
    description: "Creating wireframes, mockups, and interactive prototypes. Ensuring user experience and visual design align with your brand.",
    icon: <img src={design} alt="design" style={{ width: "50px", height: "50px" }}/>
  },
  {
    step: "03",
    title: "Development & Coding",
    description: "Building your project using modern technologies and best practices. Regular updates and transparent communication throughout.",
    icon: <img src={code} alt="code" style={{ width: "50px", height: "50px" }}/>
  },
  {
    step: "04",
    title: "Testing & Quality Assurance",
    description: "Rigorous testing across devices and browsers. Performance optimization and bug fixes to ensure flawless functionality.",
    icon: <img src={testing} alt="testing" style={{ width: "50px", height: "50px" }} />
  },
  {
    step: "05",
    title: "Deployment & Launch",
    description: "Smooth deployment to production servers. Post-launch support and maintenance to keep your project running perfectly.",
    icon: <img src={deploy} alt="deploy" style={{ width: "50px", height: "50px" }}/>
  }
];


// Counting Animation Component
const CountingNumber = ({ target, duration = 2, suffix = '', prefix = '', color = '#1f2937' }) => {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView({ threshold: 0.5, triggerOnce: true });

  useEffect(() => {
    if (inView) {
      let startTime = null;
      const animate = (currentTime) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
        const currentCount = Math.floor(progress * target);
        setCount(currentCount);
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [inView, target, duration]);

  return (
    <span ref={ref} style={{ color }}>
      {prefix}{count}{suffix}
    </span>
  );
};

const Home = ({ openContactPopup }) => {
  const techStackRef = useRef(null);
  const scrollAnimationRef = useRef(null);

  // Add missing carousel state
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);

  // Update the useEffect for autoplay and progress
  useEffect(() => {
    setProgress(0);
    const progressInterval = setInterval(() => {
      setProgress((prev) => (prev < 100 ? prev + 1 : 100));
    }, 100);
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => {
        const nextSlide = prev + 2;
        return nextSlide >= WHY_DIGITALIZE.length ? 0 : nextSlide;
      });
      setProgress(0);
    }, 10000);
    return () => {
      clearInterval(slideInterval);
      clearInterval(progressInterval);
    };
  }, [currentSlide]);

  // Optimized useInView hooks with better thresholds and rootMargin
  const [heroRef, heroInView] = useInView({ 
    threshold: 0.1, 
    triggerOnce: true,
    rootMargin: '50px'
  });
  const [problemRef, problemInView] = useInView({ 
    threshold: 0.1, 
    triggerOnce: true,
    rootMargin: '50px'
  });
  const [whyRef, whyInView] = useInView({ 
    threshold: 0.1, 
    triggerOnce: true,
    rootMargin: '50px'
  });
  const [servicesRef, servicesInView] = useInView({ 
    threshold: 0.1, 
    triggerOnce: true,
    rootMargin: '50px'
  });
  const [testimonialsRef, testimonialsInView] = useInView({ 
    threshold: 0.1, 
    triggerOnce: true,
    rootMargin: '50px'
  });

  // Optimized auto-scroll with better performance
  useEffect(() => {
    if (!techStackRef.current) return;

    let isScrolling = false;
    let scrollAmount = 0;
    const scrollSpeed = 2; // Reduced speed for better performance
    const maxScroll = techStackRef.current.scrollWidth / 2;

    const scroll = () => {
      if (!techStackRef.current || isScrolling) return;
      
      isScrolling = true;
      scrollAmount += scrollSpeed;
      
      if (scrollAmount >= maxScroll) {
        scrollAmount = 0;
      }
      
      techStackRef.current.scrollLeft = scrollAmount;
      isScrolling = false;
    };

    // Use setInterval instead of requestAnimationFrame for better performance
    const intervalId = setInterval(scroll, 50); // 20fps instead of 60fps

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  // Memoized tech stack for rendering
  const techStackElements = useMemo(() => {
    return [...TECH_STACK, ...TECH_STACK].map((tech, idx) => (
      <div className="tech-badge glass" key={idx} title={tech.name}>
        {tech.icon}
        <span>{tech.name}</span>
      </div>
    ));
  }, []);

  // Optimized button handlers
  const handleContactClick = useCallback(() => {
    openContactPopup();
  }, [openContactPopup]);



  return (
    <div className="home">
      {/* Hero Section - Blue Theme */}
      <section className="hero fullscreen-video-hero" ref={heroRef}>
      <video
        className="hero-bg-video"
        src="https://web-images.credcdn.in/v2/_next/assets/videos/landing/desktop/hero-desktop.mp4?tr=q-95"
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="hero-overlay" />

      <div className="container">
        <motion.div
          className="hero-content"
          variants={fadeInUp}
          initial="hidden"
          animate={heroInView ? 'visible' : 'hidden'}
          transition={{ duration: 0.6 }}
        >
          <h1 className="hero-title">
            Your Business is Great.
            <br />
            <span className="gradient-text">Your Website Should Be, Too.</span>
          </h1>
          <p className="hero-subtitle">
            I build AI-powered web solutions that transform your passion into profit and your processes into power.
          </p>
          <div className="hero-actions">
            <motion.button
              className="btn-primary btn-large"
              onClick={handleContactClick}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              Get Your Free Digital Strategy Session <FiArrowRight />
            </motion.button>
            <motion.button
              className="btn"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              View Our Work
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          className="floating-cards"
          variants={fadeIn}
          initial="hidden"
          animate={heroInView ? 'visible' : 'hidden'}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="floating-card card-1">
            <FiTrendingUp />
            <span>40% Revenue Increase</span>
          </div>
          <div className="floating-card card-2">
            <FiZap />
            <span>10x Faster Development</span>
          </div>
          <div className="floating-card card-3">
            <FiCheckCircle />
            <span>100% Client Satisfaction</span>
          </div>
        </motion.div>
      </div>
    </section>

      {/* Why Digitalize Section - Purple Theme */}
      <section className="why-digitalize why-purple" ref={whyRef}>
        <div className="container">
          <div className="section-header">
            <h2>Why Digitalize? The Real Cost of Staying Offline</h2>
            <p>See the most common pain points and how we solve them for you</p>
          </div>
          
          {/* Carousel Container */}
          <div className="carousel-container">
            <div className="carousel-track" style={{ transform: `translateX(-${currentSlide * 50}%)` }}>
              {WHY_DIGITALIZE.map((item, idx) => (
                <motion.div
                  key={idx}
                  className="carousel-slide"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="why-card glass">
                    <div className="card-background-shape"></div>
                    <div className="card-content">
                      <div className="why-icon-container">
                        <div className="why-icon">{item.icon}</div>
                        <div className="icon-glow"></div>
                      </div>
                      <h3>{item.title}</h3>
                      
                      <div className="problem-solution-container">
                        <div className="why-problem">
                          <div className="problem-header">
                            <span className="label">Problem:</span>
                            <div className="problem-image">
                              <img 
                                src={problem}
                                alt={`${item.title} problem illustration`}
                                loading="lazy"
                              />
                             
                            </div>
                          </div>
                          <p>{item.problem}</p>
                        </div>
                        
                        <div className="solution-arrow">
                          <FiArrowDown />
                        </div>
                        
                        <div className="why-solution">
                          <div className="solution-header">
                            <span className="label">Solution:</span>
                            <div className="solution-image">
                              <img 
                                src={solution}
                                alt={`${item.title} solution illustration`}
                                loading="lazy"
                              />
                    
                            </div>
                          </div>
                          <p>{item.solution}</p>
                        </div>
                      </div>
                      
                      <div className="card-footer">
                        <div className="impact-metrics">
                          <div className="metric">
                            <span className="metric-value">{item.impact?.time || '50%'}</span>
                            <span className="metric-label">Faster</span>
                          </div>
                          <div className="metric">
                            <span className="metric-value">{item.impact?.cost || '30%'}</span>
                            <span className="metric-label">Cost Reduction</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Carousel Progress Bar */}
            <div className="carousel-progress">
              <div className="progress-bar" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
      </section>


       {/* Website promo for react */}
      
       <section className="hero-video-section">
      <video
        className="background-video"
        src="/assets/vedios/website promo.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
        <div className="hero-overlay" />
      <div className="video-content">
        <h1>Transform ideas into powerful websites</h1>
        
      </div>
  
    </section>

      {/* Transformation Path Section - Green Theme with Counting Animation */}
      <section className="transformation-path transformation-green" ref={problemRef}>
        <div className="container">
          <motion.div
            className="section-header"
            variants={fadeInUp}
            initial="hidden"
            animate={problemInView ? "visible" : "hidden"}
            transition={{ duration: 0.6 }}
          >
            <h2>The Digital Transformation Journey</h2>
            <p>From struggling business to digital powerhouse - here's your transformation story</p>
          </motion.div>

          {/* Problem Cards - The Pain Points */}
          <motion.div
            className="problems-section"
            variants={fadeInUp}
            initial="hidden"
            animate={problemInView ? "visible" : "hidden"}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="section-subtitle">The Reality: What's Holding You Back</h3>
            <motion.div
              className="problems-grid"
              variants={staggerContainer}
              initial="hidden"
              animate={problemInView ? "visible" : "hidden"}
            >
              <motion.div
                className="problem-card glass"
                variants={fadeInLeft}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="problem-header" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div className="problem-icon">
                    <FiAlertTriangle  color="black"/>
                  </div>
                  <h4 style={{ margin: 0 }}>Losing Customers Daily</h4>
                </div>
                <div className="problem-content">
                  <p className="problem-description">
                    Your outdated website drives customers away. 73% of users leave sites that don't load quickly or look professional.
                  </p>
                  <div className="problem-stats" style={{ display: "flex", gap: "1.5rem", alignItems: "stretch" }}>
                    <div className="stat" style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <span className="stat-number">
                        <CountingNumber target={40} suffix="%" color="#dc2626" />
                      </span>
                      <span className="stat-label">Conversion Rate</span>
                    </div>
                    <div className="stat" style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <span className="stat-number">
                        <CountingNumber target={60} suffix="%" color="#dc2626" />
                      </span>
                      <span className="stat-label">Customer Trust</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="problem-card glass"
                variants={fadeInLeft}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="problem-header" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div className="problem-icon">
                    <FiClock color="black"/>
                  </div>
                  <h4 style={{ margin: 0 }}>Wasting Time & Money</h4>
                </div>
                <div className="problem-content">
                  <p className="problem-description">
                    Manual processes consume 15+ hours weekly. Paper-based systems slow down growth and increase errors.
                  </p>
                  <div className="problem-stats" style={{ display: "flex", gap: "1.5rem", alignItems: "stretch" }}>
                    <div className="stat" style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <span className="stat-number">
                        <CountingNumber target={15} suffix="hrs" color="#dc2626" />
                      </span>
                      <span className="stat-label">Wasted Weekly</span>
                    </div>
                    <div className="stat" style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <span className="stat-number">
                        <CountingNumber target={2500} prefix="$" color="#dc2626" />
                      </span>
                      <span className="stat-label">Monthly Loss</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="problem-card glass"
                variants={fadeInLeft}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="problem-header" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div className="problem-icon">
                    <FiUserX color="black"/>
                  </div>
                  <h4 style={{ margin: 0 }}>Competition Winning</h4>
                </div>
                <div className="problem-content">
                  <p className="problem-description">
                    Tech-savvy competitors are stealing your customers with better online experiences and automation.
                  </p>
                  <div className="problem-stats" style={{ display: "flex", gap: "1.5rem", alignItems: "stretch" }}>
                    <div className="stat" style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <span className="stat-number">
                        <CountingNumber target={30} suffix="%" color="#dc2626" />
                      </span>
                      <span className="stat-label">Market Share</span>
                    </div>
                    <div className="stat" style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <span className="stat-number">
                        <CountingNumber target={50} suffix="%" color="#dc2626" />
                      </span>
                      <span className="stat-label">Competitor Growth</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Transformation Arrow */}
          <motion.div
            className="transformation-arrow"
            variants={fadeInUp}
            initial="hidden"
            animate={problemInView ? "visible" : "hidden"}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="arrow-icon">
              <FiArrowRight />
            </div>
            <p>Digital Transformation</p>
          </motion.div>

          {/* Solution Cards - The Transformation */}
          <motion.div
            className="solutions-section"
            variants={fadeInUp}
            initial="hidden"
            animate={problemInView ? "visible" : "hidden"}
            transition={{ duration: 0.6, delay: 1.0 }}
          >
            <h3 className="section-subtitle">The Solution: Your Digital Future</h3>
            <motion.div
              className="solutions-grid"
              variants={staggerContainer}
              initial="hidden"
              animate={problemInView ? "visible" : "hidden"}
            >
              <motion.div
                className="solution-card glass"
                variants={fadeInRight}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="solution-header" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div className="solution-icon">
                    <FiTrendingUp color="black" />
                  </div>
                  <h4 style={{ margin: 0 }}>High-Converting Website</h4>
                </div>
                <div className="solution-content">
                  <p className="solution-description">
                    Modern, fast-loading website that converts visitors into customers with AI-powered optimization.
                  </p>
                  <div className="solution-stats">
                    <div className="stat">
                      <span className="stat-number">
                        <CountingNumber target={300} suffix="%" color="#059669" />
                      </span>
                      <span className="stat-label">Conversion Rate</span>
                    </div>
                    <div className="stat">
                      <span className="stat-number">
                        <CountingNumber target={85} suffix="%" color="#059669" />
                      </span>
                      <span className="stat-label">Customer Trust</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="solution-card glass"
                variants={fadeInRight}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="solution-header" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div className="solution-icon">
                    <FiZap color="black" />
                  </div>
                  <h4 style={{ margin: 0 }}>AI-Powered Automation</h4>
                </div>
                <div className="solution-content">
                  <p className="solution-description">
                    Intelligent automation that handles repetitive tasks, saving time and reducing human error.
                  </p>
                  <div className="solution-stats">
                    <div className="stat">
                      <span className="stat-number">
                        <CountingNumber target={15} suffix="hrs" color="#059669" />
                      </span>
                      <span className="stat-label">Time Saved Weekly</span>
                    </div>
                    <div className="stat">
                      <span className="stat-number">
                        <CountingNumber target={5000} prefix="$" color="#059669" />
                      </span>
                      <span className="stat-label">Monthly Savings</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="solution-card glass"
                variants={fadeInRight}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="solution-header" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div className="solution-icon">
                    <FiCheckCircle color="black"  />
                  </div>
                  <h4 style={{ margin: 0 }}>Competitive Advantage</h4>
                </div>
                <div className="solution-content">
                  <p className="solution-description">
                    Stay ahead of competition with cutting-edge technology and superior customer experience.
                  </p>
                  <div className="solution-stats">
                    <div className="stat">
                      <span className="stat-number">
                        <CountingNumber target={40} suffix="%" color="#059669" />
                      </span>
                      <span className="stat-label">Market Share</span>
                    </div>
                    <div className="stat">
                      <span className="stat-number">
                        <CountingNumber target={200} suffix="%" color="#059669" />
                      </span>
                      <span className="stat-label">Revenue Growth</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Transformation Process */}
          <motion.div
            className="transformation-process"
            variants={fadeInUp}
            initial="hidden"
            animate={problemInView ? "visible" : "hidden"}
            transition={{ duration: 0.6, delay: 1.5 }}
          >
            <h3 className="section-subtitle">Your Transformation Journey</h3>
            <motion.div
              className="process-steps"
              variants={staggerContainer}
              initial="hidden"
              animate={problemInView ? "visible" : "hidden"}
            >
              {TRANSFORMATION_STEPS.map((step, idx) => (
                <motion.div
                  key={idx}
                  className="process-step glass"
                  variants={fadeInUp}
                  whileHover={{ y: -3, scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="step-number">{idx + 1}</div>
                  <div className="step-icon">{step.icon}</div>
                  <h4>{step.label}</h4>
                  <p>{step.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

    {/* app promo for flutter */}
      
    <section className="hero-video-section">
      <video
        className="background-video"
        src="/assets/vedios/appps.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
        <div className="hero-overlay" />
      <div className="video-content">
        <h1>Transform ideas into powerful apps</h1>
        
      </div>
  
    </section>



     {/* Development Process Section */}
     <section className="development-process">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>Our Development Process</h2>
            <p>A systematic approach to delivering exceptional digital solutions</p>
          </motion.div>
          
          <div className="process-timeline">
            {developmentProcess.map((process, index) => (
              <motion.div
                key={index}
                className="process-step"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="step-number">{process.step}</div>
                <div className="step-content">
                  <div className="step-icon">
                    {process.icon}
                  </div>
                  <h3>{process.title}</h3>
                  <p>{process.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

  
  <section className="services-showcase-horizontal">
    <div className="container">
      <div className="section-header">
        <h2>Our Core Service Pillars</h2>
        <p>Comprehensive digital solutions tailored to your business needs</p>
      </div>

      <div className="horizontal-scroll-wrapper">
        {SERVICES.map((service, index) => (
          <div
            key={index}
            className="scroll-card"
            style={{ position: "relative", overflow: "hidden" }}
          >
            {/* Background image with transition */}
            <div
              className="scroll-card-bg"
              style={{
                backgroundImage: `url(/assets/images/${service.bgImage})`,
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundSize: "cover",
                backgroundPosition: "center",
                zIndex: 0,
                transition: "transform 0.6s cubic-bezier(0.4,0.2,0.2,1), opacity 0.6s cubic-bezier(0.4,0.2,0.2,1)",
                willChange: "transform, opacity",
              }}
            />
            <div className="overlay-blur" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 1 }} />
            <div className="card-content" style={{ position: "relative", zIndex: 2 }}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <button className="know-more-btn">Know More →</button>
            </div>
            {/* Inline hover effect for demo; move to SCSS for production */}
            <style>{`
              .scroll-card {
                cursor: pointer;
              }
              .scroll-card .scroll-card-bg {
                opacity: 0.85;
                transform: scale(1);
              }
              .scroll-card:hover .scroll-card-bg {
                opacity: 1;
                transform: scale(1.2);
                transition: transform 0.6s cubic-bezier(0.4,0.2,0.2,1), opacity 0.6s cubic-bezier(0.4,0.2,0.2,1);
              }
            `}</style>
          </div>
        ))}
      </div>
    </div>
  </section>

    


      {/* Social Proof - Teal Theme */}
      <section className="social-proof social-teal" ref={testimonialsRef}>
        <div className="container">
          <div className="section-header">
            <h2>Trusted by Business Leaders</h2>
            <p>Real results from real clients</p>
          </div>
          <div className="testimonials-grid">
            {TESTIMONIALS.map((testimonial, index) => (
              <div
                key={index}
                className="testimonial-card glass"
              >
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FiStar key={i} className="star" />
                  ))}
                </div>
                <p className="testimonial-content">"{testimonial.content}"</p>
                <div className="testimonial-author">
                  <div className="author-info">
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.role} at {testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Scrolling Tech Stack */}
          <div className="tech-stack-scroll">
            <h3>Technologies We Master</h3>
            <div className="tech-scroll-container" ref={techStackRef}>
              <div className="tech-scroll-track">
                {techStackElements}
              </div>
            </div>
          </div>
        </div>
      </section> 

      
    


      {/* Final CTA - Blue Theme */}
      <section className="final-cta final-blue">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Build Your Digital Future?</h2>
            <p>Let's transform your business into a digital powerhouse together</p>
            <motion.button
              className="btn-primary btn-large"
              onClick={handleContactClick}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              Let's Talk
              <FiArrowRight />
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home; 
