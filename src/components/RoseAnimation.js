import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './RoseAnimation.css';

const RoseAnimation = () => {
  const [bloom, setBloom] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  const handleBloom = () => {
    setBloom(true);
    setTimeout(() => setShowMessage(true), 1500);
  };

  return (
    <div className="rose-container">
      <motion.div 
        className="rose"
        animate={{ 
          scale: bloom ? 1.2 : 1,
          rotate: bloom ? 360 : 0 
        }}
        transition={{ duration: 2 }}
      >
        {/* Rose stem */}
        <div className="stem"></div>
        
        {/* Rose leaves */}
        <div className="leaf leaf-left"></div>
        <div className="leaf leaf-right"></div>
        
        {/* Rose bud */}
        <motion.div 
          className="rose-bud"
          animate={{ 
            scale: bloom ? 1.5 : 1,
            borderRadius: bloom ? "50% 50% 50% 50%" : "50% 50% 0 50%"
          }}
          transition={{ duration: 2 }}
        >
          {/* Rose petals when bloomed */}
          {bloom && (
            <>
              <div className="petal petal-1"></div>
              <div className="petal petal-2"></div>
              <div className="petal petal-3"></div>
              <div className="petal petal-4"></div>
              <div className="petal petal-5"></div>
              <div className="center-circle"></div>
            </>
          )}
        </motion.div>
      </motion.div>

      <motion.button
        className="bloom-btn"
        onClick={handleBloom}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        🌹 Click to Make the Rose Bloom 🌹
      </motion.button>

      {showMessage && (
        <motion.div
          className="bloom-message"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          Just like this rose, my love for you blossoms more each day! 🌹
        </motion.div>
      )}
    </div>
  );
};

export default RoseAnimation;