import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Clock, Smartphone, Moon, Activity, ChevronRight, RefreshCw } from 'lucide-react';
import { predictMentalHealthScore, modelWeights } from './predict';

function App() {
  const [formData, setFormData] = useState({
    age: 20,
    platform: 'Instagram',
    usageHours: 4,
    sleepHours: 7,
  });
  
  const [prediction, setPrediction] = useState(null);
  const [isPredicting, setIsPredicting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'platform' ? value : parseFloat(value) || 0
    }));
  };

  const handlePredict = (e) => {
    e.preventDefault();
    setIsPredicting(true);
    setPrediction(null);
    
    // Simulate slight delay for dramatic effect
    setTimeout(() => {
      const score = predictMentalHealthScore(
        formData.age,
        formData.platform,
        formData.usageHours,
        formData.sleepHours
      );
      setPrediction(score);
      setIsPredicting(false);
    }, 1200);
  };

  const handleReset = () => {
    setPrediction(null);
  };

  return (
    <>
      <div className="bg-shape shape-1"></div>
      <div className="bg-shape shape-2"></div>
      
      <div style={{ maxWidth: '1000px', width: '100vw', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center' }}>
        
        {/* Left Side: Information & Branding */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)', padding: '1rem', borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(139, 92, 246, 0.4)' }}>
              <Brain size={40} color="white" />
            </div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '700', lineHeight: 1.1, textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>
              Aura <br/> <span style={{ color: 'var(--primary-light)', fontSize: '1.5rem' }}>Mental Health Predictor</span>
            </h1>
          </div>
          
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '2rem' }}>
            Discover how your digital habits and sleep schedule impact your psychological well-being. Built on data science.
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[ { icon: <Smartphone size={20}/>, text: 'Platform Usage' }, { icon: <Clock size={20}/>, text: 'Screen Time' }, { icon: <Moon size={20}/>, text: 'Sleep Quality' }].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + idx * 0.1 }}
                style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(30, 41, 59, 0.4)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--card-border)' }}
              >
                <div style={{ color: 'var(--primary-light)' }}>{item.icon}</div>
                <div style={{ fontWeight: 500 }}>{item.text}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Side: Form or Results */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card"
          style={{ flex: '1 1 400px', minHeight: '500px', display: 'flex', flexDirection: 'column' }}
        >
          <AnimatePresence mode="wait">
            {prediction === null ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                style={{ padding: '2.5rem', flex: 1 }}
              >
                <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Analyze Your Habits</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Enter your details to get a wellness score.</p>
                
                <form onSubmit={handlePredict} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>Your Age</label>
                    <input 
                      type="number" 
                      name="age" 
                      value={formData.age} 
                      onChange={handleChange} 
                      className="input-field" 
                      min="13" max="100" required 
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>Most Used Social Platform</label>
                    <select 
                      name="platform" 
                      value={formData.platform} 
                      onChange={handleChange} 
                      className="input-field"
                    >
                      {modelWeights.platforms.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>Daily Screen Time (Hours)</label>
                    <input 
                      type="number" 
                      name="usageHours" 
                      value={formData.usageHours} 
                      onChange={handleChange} 
                      className="input-field" 
                      min="0" max="24" step="0.5" required 
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>Sleep Per Night (Hours)</label>
                    <input 
                      type="number" 
                      name="sleepHours" 
                      value={formData.sleepHours} 
                      onChange={handleChange} 
                      className="input-field" 
                      min="0" max="16" step="0.5" required 
                    />
                  </div>

                  <button type="submit" className="btn-primary" disabled={isPredicting} style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
                    {isPredicting ? (
                      <>
                        <RefreshCw className="spinner" style={{ animation: 'spin 1s linear infinite' }} /> 
                        Analyzing...
                      </>
                    ) : (
                      <>
                        Reveal Score <ChevronRight size={20} />
                      </>
                    )}
                  </button>
                  <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                style={{ padding: '2.5rem', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}
              >
                <div style={{ position: 'relative', width: '200px', height: '200px', marginBottom: '2rem' }}>
                  <svg width="200" height="200" viewBox="0 0 200 200">
                    <circle cx="100" cy="100" r="80" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="12" />
                    <motion.circle 
                      cx="100" cy="100" r="80" 
                      fill="none" 
                      stroke={prediction >= 7 ? "var(--success)" : prediction >= 4 ? "var(--warning)" : "var(--danger)"} 
                      strokeWidth="12" 
                      strokeLinecap="round"
                      className="progress-ring__circle"
                      initial={{ strokeDasharray: "502 502", strokeDashoffset: 502 }}
                      animate={{ strokeDashoffset: 502 - (502 * (prediction / 10)) }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                    />
                  </svg>
                  <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1 }}
                      style={{ fontSize: '3.5rem', fontWeight: 'bold', fontFamily: 'Outfit, sans-serif' }}
                    >
                      {prediction.toFixed(1)}
                    </motion.div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/ 10</div>
                  </div>
                </div>

                <motion.h3 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                  style={{ fontSize: '1.6rem', marginBottom: '1rem', color: prediction >= 7 ? "var(--success)" : prediction >= 4 ? "var(--warning)" : "var(--danger)" }}
                >
                  {prediction >= 7 ? "Good Wellness" : prediction >= 4 ? "Moderate Wellness" : "At Risk"}
                </motion.h3>

                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.7 }}
                  style={{ color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '2.5rem' }}
                >
                  {prediction >= 7 
                    ? "Your habits suggest a balanced digital lifestyle. Keep prioritizing your sleep over screen time." 
                    : prediction >= 4 
                    ? "You have a moderate score. Consider reducing your social media usage to improve your well-being." 
                    : "Your habits are heavily impacting your well-being. Drastic reduction in screen time and increased sleep is vital."}
                </motion.p>

                <motion.button 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2 }}
                  onClick={handleReset} 
                  className="btn-primary"
                  style={{ width: 'auto', background: 'transparent', border: '1px solid var(--card-border)' }}
                >
                  Recalculate
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </>
  );
}

export default App;
