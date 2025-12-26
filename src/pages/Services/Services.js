import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  FiCode,
  FiZap,
  FiTrendingUp,
  FiShield,
  FiDatabase,
  FiSmartphone,
  FiLayout
} from 'react-icons/fi';
import './Services.scss';
import Lottie from 'lottie-react';
//animations 
import webAnim from '../../assets/animation/webdevelopment.json';
import mobileAnim from '../../assets/animation/mobileapp development.json';
import uiuxAnim from '../../assets/animation/uiux.json';
import posterAnim from '../../assets/animation/posture and designs.json';
import aiAnim from '../../assets/animation/Ai AUtomation.json';



const Services = () => {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });

  const premiumservices = [
    {
      title: 'Web Development',
      desc: 'We design and develop ultra-fast, scalable, and elegant websites using modern stacks like React, Next.js, and GraphQL. Every project is tuned for performance, accessibility, and conversion.',
      anim: webAnim,
      reverse: false,
    },
    {
      title: 'Mobile App Development',
      desc: 'Native feel, cross-platform power. We create smooth, responsive apps using React Native and Flutter, ensuring beautiful UX and consistent performance across iOS and Android.',
      anim: mobileAnim,
      reverse: true,
    },
    {
      title: 'UI/UX Design',
      desc: 'Designs that go beyond beauty. We craft fluid, intuitive interfaces grounded in deep user psychology and behavior — where every element has purpose.',
      anim: uiuxAnim,
      reverse: false,
    },
    {
      title: 'Poster and Template Design',
      desc: 'We bring your brand to life with visually rich, story-driven posters and social creatives. Each design speaks loud, looks sharp, and sells harder.',
      anim: posterAnim,
      reverse: true,
    },
    {
      title: 'AI-Driven Automation',
      desc: 'Automate your workflows with intelligent systems built with OpenAI, RPA, and custom logic. From bots to dashboards, scale 10x with zero routine.',
      anim: aiAnim,
      reverse: false,
    },
  ];

  const services = [
    {
      icon: <FiCode />,
      title: "Full-Stack Development",
      description: "Custom web applications built with modern technologies",
      features: [
        "React & Node.js Applications",
        "RESTful APIs & Firebase",
        "Database Design & Optimization",
        "Cloud Deployment & DevOps"
      ],
       price: "Tailored Launch"
    },
    {
      icon: <FiSmartphone />,
      title: "Mobile App Development",
      description: "Cross-platform mobile applications",
      features: [
        "React Native Apps",
        "Progressive Web Apps",
        "Mobile-First Design",
        "App Store Deployment"
      ],
      price: "Tailored Launch"
    },
    {
      icon: < FiLayout />,
      title: "UI/UX Design",
      description: "Crafting modern, user-centric designs using tools like Figma and Canva.",
      features: [
      "Figma-Based UI Prototyping",
      "UX-Driven Wireframing & Flows",
      "Responsive & Adaptive Layouts",
      "Design Systems & Branding Consistency"
      ],
      price: "Tailored Launch"
    },
    {
      icon: <FiDatabase />,
      title: "Database & Backend",
      description: "Robust backend systems and data management",
      features: [
        "Database Design",
        "API Development",
        "Data Migration",
        "Performance Optimization"
      ],
      price: "Tailored Launch"
    },
    
    {
      icon: <FiZap />,
      title: "AI-Powered Automation",
      description: "Supercharge your web and app development with AI integrations",
      features: [
    "AI-Assisted Web Development",
    "Faster & Smarter App Builds",
    "Responsive Design Optimization",
    "Efficient & Scalable Deployment"
      ],
      price: "Tailored Launch"
    },
   
    {
      icon: <FiShield />,
      title: "Low-Code Solutions",
      description: "Rapid development using cutting-edge platforms",
      features: [
        "Webflow Development",
        "Bubble Applications",
        "WordPress Customization",
        "Shopify E-commerce"
      ],
      price: "Tailored Launch"
    },
    
   
  ];

  return (
    <div className="services-page">
      <section
        className="premium-services-section"
        style={{
          position: "relative",
          minHeight: "100vh",
          overflow: "hidden",
        }}
      >
        {/* Fixed background image for this section only */}
        <div
          className="services-bg-fixed"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100%",
            zIndex: 0,
            backgroundImage: "url('https://imageio.forbes.com/specials-images/imageserve/1131267600/0x0.jpg?format=jpg&height=600&width=1200&fit=bounds')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
            filter: "brightness(0.5) contrast(0.85) blur(5px)",
            pointerEvents: "none",
          }}
          aria-hidden="true"
        />
        <div
          className="services-hero"
          style={{
            position: "relative",
            zIndex: 1,
          }}
        >
          <div className="container">
            <motion.div 
              className="hero-content"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              style={{
                color: "#fff",
                textShadow: "0 2px 16px rgba(0,0,0,0.25)",
              }}
            >
              <h1>Our Services</h1>
              <p>
                Our Mission Is To Make Your{" "}
                <span
                  style={{
                    backgroundColor: "#B4FF63",
                    color: "black",
                    fontWeight: "bold",
                    padding: "5px",
                    borderRadius: "4px",
                  }}
                >
                  Business
                </span>{" "}
                Better Through Technology
              </p>
            </motion.div>
          </div>
        </div>
        <div
          className="premium-services"
          style={{
            position: "relative",
            zIndex: 1,
          }}
        >
          <div className="container">
            {premiumservices.map((s, i) => (
              <motion.div
                key={i}
                className={`service-block ${s.reverse ? "reverse" : ""}`}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                viewport={{ once: true }}
                style={{
                  background: "transparent",
                  borderRadius: "1.2rem",
                  marginBottom: "2.5rem",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.10)",
                  backdropFilter: "blur(2px)",
                }}
              >
                <div className="animation-box">
                  <Lottie animationData={s.anim} loop={true} />
                </div>
                <div className="text-box">
                  <h2 style={{ color: "#F2EBE2" }}>{s.title}</h2>
                  <p style={{ color: "#A5A5B1" }}>{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="services-grid" ref={ref}>
        <div className="container">
          <div className="services-list">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                className="service-item"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="service-icon">
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex}>{feature}</li>
                  ))}
                </ul>
                <div className="service-price">{service.price}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="cta-section">
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>Ready to Get Started?</h2>
            <p>Let's discuss your project and create a custom solution for your business</p>
            <button className="btn-primary btn-large">Schedule Free Consultation</button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services; 