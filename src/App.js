import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import RosePetals from './components/RosePetals';
import FloatingHearts from './components/FloatingHearts';
import RoseAnimation from './components/RoseAnimation';
import './App.css';

function App() {
  const [showConfetti, setShowConfetti] = useState(true);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    
    // Stop confetti after 8 seconds
    const confettiTimer = setTimeout(() => {
      setShowConfetti(false);
    }, 8000);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(confettiTimer);
    };
  }, []);

  return (
    <div className="App">
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={200}
          colors={['#ff6b8b', '#ff8eab', '#ff5252', '#ff4081', '#ffcc00']}
        />
      )}
      
      <RosePetals />
      <FloatingHearts />
      
      <div className="container">
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="header"
          >
            <h1 className="title">🌹 Happy Rose Day, Aprita! 🌹</h1>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="subtitle"
            >
              From Harshal with Infinite Love 💖
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <RoseAnimation />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="message-section"
        >
          <div className="message-card">
            <h2>My Dearest Aprita,</h2>
            <p>
              Every rose petal represents a moment I cherish with you. 
              Every thorn reminds me of the strength of our bond. 
              Like a rose that grows more beautiful each day, 
              my love for you only deepens with time.
            </p>
            <p>
              You are the most beautiful rose in the garden of my life, 
              and I feel blessed every day to have you by my side.
            </p>
            <div className="signature">
              <p>Forever yours,</p>
              <h3>Harshal 💕</h3>
            </div>
          </div>

          <motion.div
            className="roses-count"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 2, type: "spring", stiffness: 200 }}
          >
            <div className="rose-icon">🌹</div>
            <div className="count-text">∞ Infinite Roses for You</div>
            <div className="rose-icon">🌹</div>
          </motion.div>
        </motion.div>

        <motion.div
          className="footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
        >
          <p>May our love keep blooming like eternal roses 🌹</p>
          <p className="date">Rose Day {new Date().getFullYear()} 💖</p>
        </motion.div>
      </div>
    </div>
  );
}

export default App;