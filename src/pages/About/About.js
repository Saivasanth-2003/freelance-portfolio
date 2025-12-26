import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import Lottie from 'lottie-react';
import './About.scss';
import TeamworkAnimation from '../../assets/animation/Animation - 1751105247219.json';
import MissionAnimation from '../../assets/animation/Animation - 1751109015758.json';
import Value1 from '../../assets/animation/resultsdriven.json';
import Value2 from '../../assets/animation/innovation.json';
import Value3 from '../../assets/animation/partnership.json';
import Value4 from '../../assets/animation/continousgrowth.json';

const About = () => {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [statsRef, statsInView] = useInView({ threshold: 0.3, triggerOnce: true });

  const values = [
    {
      animation: Value1,
      title: "Results-Driven",
      description: "We focus on delivering measurable business outcomes, not just code."
    },
    {
      animation: Value2,
      title: "Innovation-First",
      description: "We stay ahead of technology trends to provide cutting-edge solutions."
    },
    {
      animation: Value3,
      title: "Client Partnership",
      description: "We build long-term relationships and become an extension of your team."
    },
    {
      animation: Value4,
      title: "Continuous Growth",
      description: "We help your business scale and evolve with technology."
    }
  ];

  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>About Digital Solutions</h1>
            <p>
              We're a team of passionate developers, designers, and strategists 
              dedicated to transforming businesses through future-ready technology.
            </p>
            <div className="about-illustration">
              <Lottie animationData={TeamworkAnimation} loop={true} />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="about-story">
        <div className="container">
          <div className="story-content">
            <motion.div 
              className="story-text"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2>Our Story</h2>
              <p>
                Founded with a mission to empower businesses through digital agility, 
                we’ve helped startups and enterprises scale faster and smarter.
              </p>
              <p>
                We believe every idea deserves the wings of world-class technology. 
                Whether you're a small brand or a growing enterprise, we turn your 
                vision into a digital powerhouse.
              </p>
              <div className="story-illustration">
                <Lottie animationData={MissionAnimation} loop={true} />
              </div>
            </motion.div>

            <motion.div 
              className="story-stats"
              ref={statsRef}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="stat-item">
                <h3>{statsInView && <CountUp end={50} duration={2} />}+</h3>
                <p>Projects Completed</p>
              </div>
              <div className="stat-item">
                <h3>{statsInView && <CountUp end={100} duration={2} />}%</h3>
                <p>Client Satisfaction</p>
              </div>
              <div className="stat-item">
                <h3>{statsInView && <CountUp end={3} duration={2} />}+</h3>
                <p>Years Experience</p>
              </div>
              <div className="stat-item">
                <h3>{statsInView && <CountUp end={10} duration={2} />}x</h3>
                <p>Faster Development</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="values-section polygon-bg" ref={ref}>
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2>Our Values</h2>
            <p>What makes us different from others in the market</p>
          </motion.div>

          <div className="values-grid">
            {values.map((value, index) => (
              <motion.div 
                key={index}
                className="value-card enhanced"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="value-animation">
                  <Lottie animationData={value.animation} loop={true} />
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="marketing-section">
        <div className="marketing-video-wrapper">
          <div className="container">
            <motion.div 
              className="marketing-content"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2>Why Businesses Choose Us</h2>
              <p>
                Like top MNCs, we implement retention-first strategies: personalized automation, 
                real-time engagement, and value-driven insights. Once a client partners with us, 
                they’re not just staying—they’re growing.
              </p>
              <p>
                Our framework isn't just development—it's a digital ecosystem. We empower your brand 
                to become self-sustaining with smart integrations and scalable infrastructure.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
