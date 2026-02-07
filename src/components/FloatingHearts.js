import React from 'react';
import { motion } from 'framer-motion';
import './FloatingHearts.css';

const FloatingHearts = ({ count = 15 }) => {
  const hearts = Array.from({ length: count });

  return (
    <div className="hearts-container">
      {hearts.map((_, i) => {
        const duration = 4 + Math.random() * 6;
        const delay = Math.random() * 3;
        const size = 20 + Math.random() * 30;
        const left = Math.random() * 100;
        const opacity = 0.3 + Math.random() * 0.7;

        return (
          <motion.div
            key={i}
            className="heart"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${left}%`,
              opacity: opacity,
            }}
            initial={{ y: window.innerHeight, x: 0, scale: 0 }}
            animate={{
              y: -100,
              x: [0, 15, -15, 10, -10, 0],
              scale: [0, 1, 1, 0.8, 0],
            }}
            transition={{
              duration: duration,
              delay: delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            ❤️
          </motion.div>
        );
      })}
    </div>
  );
};

export default FloatingHearts;