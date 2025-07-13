import React, { useState, useRef, useCallback, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, Link } from 'react-router-dom';
import { Link as ScrollLink, Element, Events, animateScroll as scroll, scrollSpy } from 'react-scroll';
import { motion } from 'framer-motion';
import Webcam from 'react-webcam';
import './App.css';

interface HistoryEntry {
  id: string;
  timestamp: string;
  category: string;
  fabric_type: string;
  trendiness: string;
  barcode?: string;
  value_range: string;
  min_value: number;
  max_value: number;
  image: string;
}

// Landing Page Component
const LandingPage = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-logo">
            <h2>ThreadSense</h2>
          </div>
                      <div className="nav-menu">
              <ScrollLink to="home" smooth={true} duration={500} className="nav-link">Home</ScrollLink>
              <ScrollLink to="how-it-works" smooth={true} duration={500} className="nav-link">How It Works</ScrollLink>
              <ScrollLink to="problem" smooth={true} duration={500} className="nav-link">Problem</ScrollLink>
              <ScrollLink to="solution" smooth={true} duration={500} className="nav-link">Our Solution</ScrollLink>
              <ScrollLink to="sustainability" smooth={true} duration={500} className="nav-link">Sustainability</ScrollLink>
              <ScrollLink to="team" smooth={true} duration={500} className="nav-link">Our Team</ScrollLink>
              <ScrollLink to="contact" smooth={true} duration={500} className="nav-link">Contact</ScrollLink>
              <Link to="/login" className="nav-link login-btn">Login</Link>
            </div>
        </div>
      </nav>

      {/* Hero Section */}
      <Element name="home" className="hero-section">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-text"
          >
            <h1>
              Give Clothes a New Purpose.<br />
              Drive Sustainability with Every Donation.
            </h1>
            <p>
              ThreadSense uses AI to sort donated clothes and estimate their value — 
              making reuse and recycling smarter.
            </p>
            <ScrollLink to="how-it-works" smooth={true} duration={500}>
              <button className="cta-button">Get Started</button>
            </ScrollLink>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-visual"
          >
            <img
              src="/walmart1.jpg"
              alt="ThreadSense Hero Image"
              style={{
                maxWidth: '500px',
                width: '100%',
                height: 'auto',
                display: 'block',
                margin: '40px auto',
                objectFit: 'contain',
              }}
            />
          </motion.div>
        </div>
      </Element>

      {/* How It Works Section */}
      <Element name="how-it-works" className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>How It Works</h2>
            <div className="steps-container">
              <div className="step">
                <div className="step-number">1</div>
                <h3>Upload Images</h3>
                <p>Staff uploads or captures up to 3 images of the clothing item</p>
              </div>
              <div className="step">
                <div className="step-number">2</div>
                <h3>Answer Questions</h3>
                <p>AI asks 2 simple questions: fabric type and trendiness</p>
              </div>
              <div className="step">
                <div className="step-number">3</div>
                <h3>Get Prediction</h3>
                <p>Receive category classification and estimated value range</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Element>

      {/* Problem Section */}
      <Element name="problem" className="section problem-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="problem-content">
              <div className="problem-text">
                <h2>The Problem</h2>
                <p>
                  Millions of clothes go unused or are discarded without proper reuse. 
                  Traditional donation systems lack the intelligence to maximize the value 
                  of each garment, leading to environmental waste and missed opportunities 
                  for circular fashion economy.
                </p>
                <div className="problem-stats">
                  <div className="stat">
                    <span className="stat-number">92M</span>
                    <span className="stat-label">Tons of textile waste annually</span>
                  </div>
                  <div className="stat">
                    <span className="stat-number">85%</span>
                    <span className="stat-label">Of donated clothes end up in landfills</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Element>

      {/* Our Solution Section */}
      <Element name="solution" className="section solution-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="solution-content">
              <h2>Our Solution</h2>
              <p className="solution-intro">
                To tackle the massive problem of clothing waste, ThreadSense uses AI to classify donated clothes into three smart categories — Reusable, Redesignable, and Recyclable. This helps Walmart staff make faster decisions and guide sustainable reuse, redesign, or recycling of apparel.
              </p>
              <div className="solution-cards">
                <div className="solution-card">
                  <div className="card-icon">♻️</div>
                  <h3>Reusable</h3>
                  <p>Clothes in good or excellent condition</p>
                  <p>Can be directly resold in-store</p>
                  <p>Promotes circular fashion and reduces production need</p>
                </div>
                <div className="solution-card">
                  <div className="card-icon">🎨</div>
                  <h3>Redesignable</h3>
                  <p>Slightly damaged or outdated items</p>
                  <p>Ideal for redesign, patchwork, or upcycling</p>
                  <p>Gives new life to old garments through creativity</p>
                </div>
                <div className="solution-card">
                  <div className="card-icon">🧵</div>
                  <h3>Recyclable</h3>
                  <p>Torn, heavily worn, or unusable clothes</p>
                  <p>Sent for textile fiber recovery or downcycling</p>
                  <p>Prevents unnecessary landfill waste</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Element>

      {/* Sustainability Section */}
      <Element name="sustainability" className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>Sustainability Impact</h2>
            <div className="sustainability-grid">
              <div className="impact-card">
                <div className="impact-icon">♻️</div>
                <h3>Reduces Waste</h3>
                <p>Intelligent sorting prevents usable clothes from ending up in landfills</p>
              </div>
              <div className="impact-card">
                <div className="impact-icon">🔄</div>
                <h3>Enables Smarter Reuse</h3>
                <p>AI-powered value estimation maximizes resale potential</p>
              </div>
              <div className="impact-card">
                <div className="impact-icon">🌍</div>
                <h3>Circular Fashion Economy</h3>
                <p>Empowers local communities with sustainable fashion solutions</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Element>

      {/* Team Section */}
      <Element name="team" className="section team-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>Our Team</h2>
            <div className="team-grid">
              <div className="team-member">
                <div className="member-avatar">👩‍💻</div>
                <h3>Harsha Priya</h3>
                <p>AI/ML Specialist</p>
                <p>Expert in computer vision and deep learning algorithms</p>
              </div>
              <div className="team-member">
                <div className="member-avatar">👩‍💻</div>
                <h3>Lalitha Sri Harshitha</h3>
                <p>Full-Stack Developer</p>
                <p>Frontend and backend development expert</p>
              </div>
              <div className="team-member">
                <div className="member-avatar">👩‍💻</div>
                <h3>Reshma</h3>
                <p>Data Scientist</p>
                <p>Specialized in data analysis and model optimization</p>
              </div>
              <div className="team-member">
                <div className="member-avatar">👩‍💻</div>
                <h3>Swetha</h3>
                <p>UI/UX Designer</p>
                <p>Creating intuitive and beautiful user experiences</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Element>

      {/* Contact Section */}
      <Element name="contact" className="section contact-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>Contact Us</h2>
            <div className="contact-content">
              <div className="contact-info">
                <div className="contact-item">
                  <div className="contact-icon">📧</div>
                  <div>
                    <h3>Email</h3>
                    <p>threadsense.team@gmail.com</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">📍</div>
                  <div>
                    <h3>Location</h3>
                    <p>San Francisco, CA</p>
                  </div>
                </div>
              </div>
              <div className="contact-form">
                <h3>Send us a message</h3>
                <form>
                  <input type="text" placeholder="Your Name" />
                  <input type="email" placeholder="Your Email" />
                  <textarea placeholder="Your Message"></textarea>
                  <button type="submit" className="submit-btn">Send Message</button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </Element>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>ThreadSense</h3>
              <p>Revolutionizing fashion sustainability through AI</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><ScrollLink to="home" smooth={true} duration={500}>Home</ScrollLink></li>
                <li><ScrollLink to="how-it-works" smooth={true} duration={500}>How It Works</ScrollLink></li>
                <li><ScrollLink to="team" smooth={true} duration={500}>Team</ScrollLink></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Follow Us</h4>
              <div className="social-links">
                <a href="#" className="social-link">Twitter</a>
                <a href="#" className="social-link">LinkedIn</a>
                <a href="#" className="social-link">GitHub</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 ThreadSense. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Login Page Component
const LoginPage = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (credentials.email === 'staff@example.com' && credentials.password === 'password123') {
      // Use React Router navigation instead of window.location
      navigate('/dashboard');
    } else {
      setError('Invalid credentials. Use staff@example.com / password123');
    }
  };

  return (
    <div className="login-page">
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <h2>ThreadSense</h2>
          </div>
          <Link to="/" className="back-btn">← Back to Home</Link>
        </div>
      </nav>

      <div className="login-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="login-card"
        >
          <h2>Staff Login</h2>
          <form onSubmit={handleLogin} className="login-form">
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={credentials.email}
                onChange={(e) => setCredentials(prev => ({ ...prev, email: e.target.value }))}
                required
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={credentials.password}
                onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
                required
              />
            </div>
            {error && <div className="error-message">{error}</div>}
            <button type="submit" className="login-submit-btn">
              Login
            </button>
          </form>
          <p className="login-note">
            Demo credentials: staff@example.com / password123
          </p>
        </motion.div>
      </div>
    </div>
  );
};

// Staff Dashboard Component
const StaffDashboard = () => {
  const navigate = useNavigate();
  const webcamRef = useRef<Webcam>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // State for navigation
  const [currentTab, setCurrentTab] = useState<'scan' | 'history'>('scan');
  
  // State for images
  const [capturedImages, setCapturedImages] = useState<string[]>([]);
  const [isCameraOn, setIsCameraOn] = useState(false);
  
  // State for form inputs
  const [fabricType, setFabricType] = useState('Cotton');
  const [trendiness, setTrendiness] = useState('Trendy');
  const [barcode, setBarcode] = useState('');
  
  // State for processing
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [classificationResult, setClassificationResult] = useState<any>(null);
  
  // State for history
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  // Load history from localStorage on component mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('threadsense_history');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);



  const startCamera = () => {
    setIsCameraOn(true);
    setError(null);
    setSuccess(null);
  };

  const stopCamera = () => {
    setIsCameraOn(false);
  };

  const captureImage = useCallback(() => {
    if (webcamRef.current && capturedImages.length < 3) {
      const imageSrc = webcamRef.current.getScreenshot();
      if (imageSrc) {
        setCapturedImages(prev => [...prev, imageSrc]);
      }
    }
  }, [capturedImages.length]);

  const removeImage = (index: number) => {
    setCapturedImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && capturedImages.length < 3) {
      const newImages: string[] = [];
      const maxFiles = Math.min(files.length, 3 - capturedImages.length);
      
      for (let i = 0; i < maxFiles; i++) {
        const reader = new FileReader();
        reader.onload = (e) => {
          if (e.target?.result) {
            newImages.push(e.target.result as string);
            if (newImages.length === maxFiles) {
              setCapturedImages(prev => [...prev, ...newImages]);
            }
          }
        };
        reader.readAsDataURL(files[i]);
      }
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const submitClassification = async () => {
    if (capturedImages.length === 0) {
      setError('Please capture or upload at least one image');
      return;
    }

    setIsProcessing(true);
    setError(null);
    setSuccess(null);

    try {
      // For now, we'll use the first image for classification
      // In a real implementation, you might want to send all images
      const imageData = capturedImages[0];
      
      // Convert base64 to blob
      const response = await fetch(imageData);
      const blob = await response.blob();

      const formData = new FormData();
      formData.append('image', blob, 'image.jpg');
      formData.append('fabric_type', fabricType);
      formData.append('trendiness', trendiness);
      if (barcode) {
        formData.append('barcode', barcode);
      }

      const result = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        body: formData,
      });

      if (!result.ok) {
        throw new Error('Classification failed');
      }

      const data = await result.json();
      setClassificationResult(data);
      
      // Add to history
      const historyEntry: HistoryEntry = {
        id: Date.now().toString(),
        timestamp: data.history_entry.timestamp,
        category: data.history_entry.category,
        fabric_type: data.history_entry.fabric_type,
        trendiness: data.history_entry.trendiness,
        barcode: data.history_entry.barcode || undefined,
        value_range: data.history_entry.value_range,
        min_value: data.history_entry.min_value,
        max_value: data.history_entry.max_value,
        image: imageData
      };
      const updatedHistory = [historyEntry, ...history];
      setHistory(updatedHistory);
      localStorage.setItem('threadsense_history', JSON.stringify(updatedHistory));
      
      setSuccess('Classification completed successfully!');
      
    } catch (err) {
      console.error('Classification error:', err);
      
      // Fallback response when backend is not connected - implement sophisticated 3-step logic
      const fabricLower = fabricType.toLowerCase();
      const trendinessLower = trendiness.toLowerCase();
      
      // Step 1: AI Prediction (simulated based on fabric type)
      let aiPrediction;
      if (['silk', 'wool'].includes(fabricLower)) {
        aiPrediction = 'Reusable';
      } else if (['cotton', 'denim'].includes(fabricLower)) {
        aiPrediction = 'Redesignable';
      } else {
        aiPrediction = 'Recyclable';
      }
      
      // Step 2: Trendiness Adjustment
      let finalCategory = aiPrediction;
      if (aiPrediction === 'Recyclable' && trendinessLower === 'trendy') {
        finalCategory = 'Redesignable';
      } else if (aiPrediction === 'Redesignable' && trendinessLower === 'trendy') {
        finalCategory = 'Reusable';
      }
      
      // Step 3: Updated Value Ranges by Category
      let minValue, maxValue;
      
      if (finalCategory === 'Reusable') {
        // Reusable items: $3-15 range
        if (fabricLower === 'silk' || fabricLower === 'wool') {
          minValue = trendinessLower === 'trendy' ? 8.0 : 5.0;
          maxValue = trendinessLower === 'trendy' ? 15.0 : 12.0;
        } else if (fabricLower === 'cotton' || fabricLower === 'denim') {
          minValue = trendinessLower === 'trendy' ? 6.0 : 3.0;
          maxValue = trendinessLower === 'trendy' ? 12.0 : 8.0;
        } else { // polyester, linen, other
          minValue = trendinessLower === 'trendy' ? 4.0 : 3.0;
          maxValue = trendinessLower === 'trendy' ? 10.0 : 6.0;
        }
      } else if (finalCategory === 'Redesignable') {
        // Redesignable items: $3-10 range
        if (fabricLower === 'silk' || fabricLower === 'wool') {
          minValue = trendinessLower === 'trendy' ? 5.0 : 3.0;
          maxValue = trendinessLower === 'trendy' ? 10.0 : 7.0;
        } else if (fabricLower === 'cotton' || fabricLower === 'denim') {
          minValue = trendinessLower === 'trendy' ? 4.0 : 3.0;
          maxValue = trendinessLower === 'trendy' ? 8.0 : 5.0;
        } else { // polyester, linen, other
          minValue = 3.0;
          maxValue = trendinessLower === 'trendy' ? 6.0 : 4.0;
        }
      } else { // Recyclable
        // Recyclable items: $1-5 range
        minValue = 1.0;
        maxValue = trendinessLower === 'trendy' ? 4.0 : 2.0;
      }
      
      const rangeDisplay = `$${minValue.toFixed(1)} - $${maxValue.toFixed(1)}`;
      
      const fallbackData = {
        category: finalCategory,
        value_prediction: {
          range_display: rangeDisplay
        },
        history_entry: {
          fabric_type: fabricType,
          trendiness: trendiness,
          timestamp: new Date().toISOString(),
          barcode: barcode || null,
          value_range: rangeDisplay,
          min_value: minValue,
          max_value: maxValue
        }
      };
      
      setClassificationResult(fallbackData);
      
      // Add to history
      const historyEntry: HistoryEntry = {
        id: Date.now().toString(),
        timestamp: fallbackData.history_entry.timestamp,
        category: fallbackData.category,
        fabric_type: fallbackData.history_entry.fabric_type,
        trendiness: fallbackData.history_entry.trendiness,
        barcode: fallbackData.history_entry.barcode || undefined,
        value_range: fallbackData.history_entry.value_range,
        min_value: fallbackData.history_entry.min_value,
        max_value: fallbackData.history_entry.max_value,
        image: capturedImages[0]
      };
      const updatedHistory = [historyEntry, ...history];
      setHistory(updatedHistory);
      localStorage.setItem('threadsense_history', JSON.stringify(updatedHistory));
      
      setSuccess('Classification completed successfully! (Demo mode)');
      console.log('Using fallback response - backend may not be connected');
    } finally {
      setIsProcessing(false);
    }
  };

  const resetForm = () => {
    setCapturedImages([]);
    setFabricType('Cotton');
    setTrendiness('Trendy');
    setBarcode('');
    setClassificationResult(null);
    setError(null);
    setSuccess(null);
    setIsCameraOn(false);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('threadsense_history');
  };

  const handleLogout = () => {
    navigate('/');
  };

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="dashboard-page">
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <h2>ThreadSense Staff Dashboard</h2>
          </div>
          <div className="nav-menu">
            <button onClick={handleLogout} className="nav-link logout-btn">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="dashboard-content">
        {/* Navigation Tabs */}
        <div className="dashboard-nav">
          <button 
            className={`nav-tab ${currentTab === 'scan' ? 'active' : ''}`}
            onClick={() => setCurrentTab('scan')}
          >
            📸 Scan Cloth
          </button>
          <button 
            className={`nav-tab ${currentTab === 'history' ? 'active' : ''}`}
            onClick={() => setCurrentTab('history')}
          >
            📋 History ({history.length})
          </button>
        </div>

        {currentTab === 'scan' ? (
          <motion.div 
            className="staff-input-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="form-header">
              <h2>Cloth Classification</h2>
              <p>Capture or upload images and provide details for AI-powered classification</p>
            </div>

            {error && (
              <motion.div 
                className="error-message"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                {error}
              </motion.div>
            )}

            {success && (
              <motion.div 
                className="success-message"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <span className="success-icon">✅</span>
                {success}
              </motion.div>
            )}

            {classificationResult && (
              <motion.div 
                className="result-section"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h3>Classification Result</h3>
                <div className="result-card">
                  <div className="result-item">
                    <strong>Category:</strong> 
                    <span className={`category-badge ${classificationResult.category.toLowerCase()}`}>
                      {classificationResult.category}
                    </span>
                  </div>
                  <div className="result-item">
                    <strong>Value Range:</strong> 
                    <span className="value-range">{classificationResult.value_prediction.range_display}</span>
                    {classificationResult.value_prediction.source === 'gpt' && (
                      <span className="gpt-badge">🤖 AI Pricing</span>
                    )}
                  </div>
                  {classificationResult.value_prediction.reasoning && (
                    <div className="result-item">
                      <strong>Pricing Reasoning:</strong> 
                      <span className="reasoning-text">{classificationResult.value_prediction.reasoning}</span>
                    </div>
                  )}
                  {classificationResult.value_prediction.market_factors && classificationResult.value_prediction.market_factors.length > 0 && (
                    <div className="result-item">
                      <strong>Market Factors:</strong> 
                      <div className="market-factors">
                        {classificationResult.value_prediction.market_factors.map((factor: string, index: number) => (
                          <span key={index} className="market-factor-tag">{factor}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="result-item">
                    <strong>Fabric Type:</strong> {classificationResult.history_entry.fabric_type}
                  </div>
                  <div className="result-item">
                    <strong>Trendiness:</strong> {classificationResult.history_entry.trendiness}
                  </div>
                </div>
                <button onClick={resetForm} className="new-classification-btn">
                  New Classification
                </button>
              </motion.div>
            )}

            {!classificationResult && (
              <>
                {/* Camera Section */}
                <div className="camera-section">
                  <h3>Image Capture</h3>
                  
                  <div className="camera-controls">
                    {!isCameraOn ? (
                      <button onClick={startCamera} className="camera-btn">
                        📷 Start Camera
                      </button>
                    ) : (
                      <button onClick={stopCamera} className="camera-btn">
                        ❌ Stop Camera
                      </button>
                    )}
                    
                    <button onClick={triggerFileUpload} className="upload-btn">
                      📁 Upload Files
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleFileUpload}
                      style={{ display: 'none' }}
                    />
                  </div>

                  {isCameraOn && (
                    <div className="webcam-container">
                      <Webcam
                        ref={webcamRef}
                        screenshotFormat="image/jpeg"
                        mirrored={true}
                        className="webcam-preview"
                      />
                      <button 
                        onClick={captureImage} 
                        disabled={capturedImages.length >= 3}
                        className="capture-btn"
                      >
                        📸 Capture ({capturedImages.length}/3)
                      </button>
                    </div>
                  )}

                  {/* Image Thumbnails */}
                  {capturedImages.length > 0 && (
                    <div className="image-thumbnails">
                      <h4>Captured Images ({capturedImages.length}/3)</h4>
                      <div className="thumbnail-grid">
                        {capturedImages.map((image, index) => (
                          <div key={index} className="thumbnail-container">
                            <img src={image} alt={`Captured ${index + 1}`} />
                            <button 
                              onClick={() => removeImage(index)}
                              className="remove-thumbnail-btn"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Form Section */}
                <div className="form-section">
                  <h3>Classification Details</h3>
                  
                  <div className="form-grid">
                    <div className="form-group">
                      <label htmlFor="fabric-type">Fabric Type</label>
                      <select 
                        id="fabric-type"
                        value={fabricType} 
                        onChange={(e) => setFabricType(e.target.value)}
                        className="form-select"
                      >
                        <option value="Cotton">Cotton</option>
                        <option value="Polyester">Polyester</option>
                        <option value="Wool">Wool</option>
                        <option value="Silk">Silk</option>
                        <option value="Denim">Denim</option>
                        <option value="Linen">Linen</option>
                      </select>
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="trendiness">Trendiness</label>
                      <select 
                        id="trendiness"
                        value={trendiness} 
                        onChange={(e) => setTrendiness(e.target.value)}
                        className="form-select"
                      >
                        <option value="Trendy">Trendy</option>
                        <option value="Outdated">Outdated</option>
                        <option value="Neutral">Neutral</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="barcode">Barcode (Optional)</label>
                    <input
                      id="barcode"
                      type="text"
                      value={barcode}
                      onChange={(e) => setBarcode(e.target.value)}
                      placeholder="Enter barcode if available"
                      className="form-input"
                    />
                  </div>

                  <button 
                    onClick={submitClassification} 
                    disabled={isProcessing || capturedImages.length === 0}
                    className="submit-btn"
                  >
                    {isProcessing ? (
                      <>
                        <div className="loading-spinner"></div>
                        Processing...
                      </>
                    ) : (
                      'Classify Images'
                    )}
                  </button>
                </div>
              </>
            )}
          </motion.div>
        ) : (
          <motion.div 
            className="history-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="history-header">
              <h2>Classification History</h2>
              {history.length > 0 && (
                <button onClick={clearHistory} className="clear-history-btn">
                  Clear History
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#718096' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
                <h3>No classifications yet</h3>
                <p>Start by scanning some clothes to see your history here.</p>
              </div>
            ) : (
              <div className="history-grid">
                {history.map((item) => (
                  <div key={item.id} className="history-item">
                    <img 
                      src={item.image} 
                      alt="Classified item" 
                      className="history-image"
                    />
                    <div className="history-details">
                      <div className="history-date">{formatDate(item.timestamp)}</div>
                      <div className="history-category">
                        Category: <span className={`category-badge ${item.category.toLowerCase()}`}>
                          {item.category}
                        </span>
                      </div>
                      <div className="history-value">
                        Value: {item.value_range}
                      </div>
                      <div className="history-fabric">
                        {item.fabric_type} • {item.trendiness}
                        {item.barcode && ` • Barcode: ${item.barcode}`}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

// Main App Component
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<StaffDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
