import { motion } from "motion/react";
import { Sparkles, Zap, Star } from "lucide-react";
import { useState, useEffect } from "react";

interface AnimatedLogoProps {
  size?: "sm" | "md" | "lg";
  showParticles?: boolean;
}

export function AnimatedLogo({ size = "md", showParticles = true }: AnimatedLogoProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const sizeClasses = {
    sm: { container: "text-2xl", icon: "w-10 h-10", iconSize: "h-5 w-5" },
    md: { container: "text-3xl", icon: "w-12 h-12", iconSize: "h-6 w-6" },
    lg: { container: "text-5xl md:text-6xl", icon: "w-20 h-20", iconSize: "h-10 w-10" }
  };

  const currentSize = sizeClasses[size];

  // Particle positions for floating elements
  const particles = [
    { x: -30, y: -20, delay: 0, icon: Star },
    { x: 40, y: -15, delay: 0.2, icon: Sparkles },
    { x: -25, y: 25, delay: 0.4, icon: Zap },
    { x: 35, y: 30, delay: 0.6, icon: Star },
  ];

  return (
    <div className="relative inline-flex items-center gap-3">
      {/* Floating Particles */}
      {showParticles && mounted && particles.map((particle, index) => (
        <motion.div
          key={index}
          className="absolute pointer-events-none"
          initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            scale: [0, 1, 1, 0],
            x: [0, particle.x, particle.x, particle.x * 1.5],
            y: [0, particle.y, particle.y, particle.y * 1.5],
            rotate: [0, 180, 360, 540],
          }}
          transition={{
            duration: 3,
            delay: particle.delay,
            repeat: Infinity,
            repeatDelay: 2,
            ease: "easeInOut"
          }}
        >
          <particle.icon className={`${size === 'lg' ? 'h-4 w-4' : 'h-3 w-3'} text-violet-400`} />
        </motion.div>
      ))}

      {/* Animated Icon Container */}
      <motion.div
        className={`${currentSize.icon} relative`}
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 15,
          delay: 0.1
        }}
      >
        {/* Glowing background rings */}
        <motion.div
          className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 opacity-20 blur-xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Main icon container */}
        <motion.div
          className="relative w-full h-full bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-600 rounded-xl flex items-center justify-center shadow-lg overflow-hidden"
          whileHover={{ rotate: 360, scale: 1.1 }}
          transition={{ duration: 0.6 }}
          style={{
            backgroundSize: "200% 200%",
          }}
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
        >
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
            animate={{
              x: ["-100%", "100%"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 3,
              ease: "easeInOut"
            }}
          />
          
          {/* Icon */}
          <motion.div
            animate={{
              rotate: [0, 5, -5, 0],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Sparkles className={`${currentSize.iconSize} text-white relative z-10`} />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Animated Text */}
      <div className="relative">
        <motion.h1
          className={`${currentSize.container} relative inline-block`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 15,
            delay: 0.3
          }}
        >
          {/* Gradient text with animation */}
          <motion.span
            className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent"
            style={{
              backgroundSize: "200% 200%",
            }}
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            Quiz
          </motion.span>
          <motion.span
            className="bg-gradient-to-r from-fuchsia-600 via-pink-600 to-violet-600 bg-clip-text text-transparent"
            style={{
              backgroundSize: "200% 200%",
            }}
            animate={{
              backgroundPosition: ["100% 50%", "0% 50%", "100% 50%"],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            Verse
          </motion.span>

          {/* Underline animation */}
          <motion.div
            className="absolute -bottom-1 left-0 h-1 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{
              duration: 1,
              delay: 0.8,
              ease: "easeOut"
            }}
          />

          {/* Sparkle effect on text */}
          <motion.div
            className="absolute -top-2 -right-2"
            initial={{ scale: 0, rotate: 0 }}
            animate={{
              scale: [0, 1, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 2,
              delay: 1.2,
              repeat: Infinity,
              repeatDelay: 5,
            }}
          >
            <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
          </motion.div>
        </motion.h1>

        {/* Subtitle with typing effect */}
        {size === "lg" && (
          <motion.p
            className="text-sm md:text-base text-muted-foreground mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
          >
            <motion.span
              initial={{ width: 0 }}
              animate={{ width: "auto" }}
              transition={{ delay: 1.5, duration: 1.5 }}
              className="inline-block overflow-hidden whitespace-nowrap"
            >
              Learn, Earn, and Explore the Universe of Knowledge ✨
            </motion.span>
          </motion.p>
        )}
      </div>
    </div>
  );
}
