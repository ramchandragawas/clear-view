import React, { useState, useEffect, useRef } from 'react';
import { FaUsers, FaGlasses, FaAward, FaSmile } from 'react-icons/fa';
import './StatsCounter.css';

const StatsCounter = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({
    customers: 0,
    frames: 0,
    years: 0,
    satisfaction: 0
  });
  const sectionRef = useRef(null);

  const stats = [
    { icon: <FaUsers />, target: 15000, label: 'Happy Patients', suffix: '+', key: 'customers' },
    { icon: <FaGlasses />, target: 500, label: 'Frame Styles', suffix: '+', key: 'frames' },
    { icon: <FaAward />, target: 12, label: 'Years of Trust', suffix: '', key: 'years' },
    { icon: <FaSmile />, target: 98, label: 'Satisfaction Rate', suffix: '%', key: 'satisfaction' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (isVisible) {
      stats.forEach((stat) => {
        const duration = 2000;
        const steps = 60;
        const increment = stat.target / steps;
        let current = 0;
        
        const timer = setInterval(() => {
          current += increment;
          if (current >= stat.target) {
            current = stat.target;
            clearInterval(timer);
          }
          setCounts(prev => ({
            ...prev,
            [stat.key]: Math.floor(current)
          }));
        }, duration / steps);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVisible]);

  return (
    <section className="stats-section" ref={sectionRef}>
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="stat-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-number">
                {counts[stat.key].toLocaleString()}{stat.suffix}
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
