import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Laptop, PieChart, Book } from 'lucide-react';

const springConfig = { damping: 25, stiffness: 150 };

const FloatingElement = ({ index, mouseX, mouseY, children, className, style, animation }) => {
  const x = useSpring(mouseX, { ...springConfig, stiffness: 100 - index * 10 });
  const y = useSpring(mouseY, { ...springConfig, stiffness: 100 - index * 10 });

  return (
    <motion.div
      className={`absolute ${className}`}
      style={{ ...style, x, y }}
      animate={animation.animate}
      transition={animation.transition}
    >
      {children}
    </motion.div>
  );
};

const GlowingOrb = ({ index, mouseX, mouseY }) => {
    const x = useSpring(mouseX, { ...springConfig, stiffness: 80 - index * 5 });
    const y = useSpring(mouseY, { ...springConfig, stiffness: 80 - index * 5 });

    return (
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 40 + index * 10,
            height: 40 + index * 10,
            left: `${5 + index * 15}%`,
            top: `${15 + index * 12}%`,
            background: `radial-gradient(circle, ${
              index % 2 === 0 ? 'rgba(59, 130, 246, 0.3)' : 'rgba(168, 85, 247, 0.3)'
            } 0%, transparent 70%)`,
            filter: 'blur(20px)',
            x,
            y,
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 3 + index * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
    );
};


const Hero3D = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set((clientX / innerWidth - 0.5) * 100);
      mouseY.set((clientY / innerHeight - 0.5) * 100);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
      {/* Floating cubes */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-20 h-20 bg-gradient-to-br from-blue-500/20 to-purple-600/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl"
          style={{
            left: `${15 + i * 15}%`,
            top: `${20 + (i % 3) * 25}%`,
            x,
            y,
            rotateX: 45,
            rotateY: 45,
            rotateZ: i * 45,
          }}
          animate={{
            y: [0, -30, 0],
            rotateZ: [i * 45, i * 45 + 180, i * 45],
          }}
          transition={{
            duration: 8 + i,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
      
      {/* New Floating UI elements */}
       <FloatingElement
        index={1} mouseX={mouseX} mouseY={mouseY}
        className="w-24 h-24 bg-slate-800/50 backdrop-blur-md border border-cyan-500/30 rounded-2xl flex items-center justify-center"
        style={{ left: '20%', top: '15%'}}
        animation={{
          animate: { y: [0, 20, 0], rotate: [0, -10, 0] },
          transition: { duration: 7, repeat: Infinity, ease: 'easeInOut' }
        }}
       >
        <Laptop className="w-12 h-12 text-cyan-400"/>
       </FloatingElement>

       <FloatingElement
        index={2} mouseX={mouseX} mouseY={mouseY}
        className="w-28 h-28 bg-slate-800/50 backdrop-blur-md border border-pink-500/30 rounded-full flex items-center justify-center"
        style={{ left: '70%', top: '25%'}}
        animation={{
          animate: { y: [0, -25, 0], rotate: [0, 15, 0] },
          transition: { duration: 9, repeat: Infinity, ease: 'easeInOut' }
        }}
       >
        <PieChart className="w-14 h-14 text-pink-400"/>
       </FloatingElement>

       <FloatingElement
        index={3} mouseX={mouseX} mouseY={mouseY}
        className="w-20 h-24 bg-slate-800/50 backdrop-blur-md border border-blue-500/30 rounded-lg flex items-center justify-center"
        style={{ left: '15%', top: '60%'}}
        animation={{
          animate: { y: [0, -15, 0], rotate: [0, 20, 0] },
          transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' }
        }}
       >
        <Book className="w-10 h-10 text-blue-400"/>
       </FloatingElement>

      {/* Glowing orbs */}
      {[...Array(6)].map((_, i) => (
        <GlowingOrb key={`orb-${i}`} index={i} mouseX={mouseX} mouseY={mouseY} />
      ))}
    </div>
  );
};

export default Hero3D;