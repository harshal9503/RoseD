import React from 'react';
import { motion } from 'framer-motion';
import './RosePetals.css';

const RosePetals = ({ count = 50 }) => {
  const petals = Array.from({ length: count });

  return (
    <div className="petals-container">
      {petals.map((_, i) => {
        const duration = 3 + Math.random() * 7;
        const delay = Math.random() * 5;
        const size = 15 + Math.random() * 20;
        const left = Math.random() * 100;
        const color = ['#ff6b8b', '#ff8eab', '#ff5252', '#ff4081'][
          Math.floor(Math.random() * 4)
        ];

        return (
          <motion.div
            key={i}
            className="petal"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${left}%`,
              backgroundColor: color,
              borderRadius: '50% 0 50% 50%',
              transform: 'rotate(45deg)',
            }}
            initial={{ y: -100, x: 0, rotate: 0, opacity: 0 }}
            animate={{
              y: window.innerHeight + 100,
              x: [0, 20, -20, 10, -10, 0],
              rotate: 360,
              opacity: [0, 1, 1, 0.5, 0],
            }}
            transition={{
              duration: duration,
              delay: delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        );
      })}
    </div>
  );
};

export default RosePetals;