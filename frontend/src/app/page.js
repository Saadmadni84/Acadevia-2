"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";

// Dynamic import for Three.js component
const SolarSystem = dynamic(() => import("../components/three/SolarSystem"), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-black" />,
});

export default function LandingPage() {
  const router = useRouter();

  const handleStartLearning = () => {
    router.push("/home");
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      <SolarSystem />

      <div className="absolute inset-0 flex items-center justify-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <motion.h1
            className="text-6xl md:text-8xl font-bold mb-4"
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gradient">Welcome to Learning Arena</span>
          </motion.h1>

          <motion.h2
            className="text-4xl md:text-6xl font-bold text-white mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Acadevia
          </motion.h2>

          <motion.p
            className="text-xl md:text-2xl text-gray-300 mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            "Embark on a Cosmic Journey of Knowledge - Where Learning Meets the
            Stars"
          </motion.p>

          <motion.button
            onClick={handleStartLearning}
            className="px-8 py-4 bg-gradient-to-r from-cosmic-purple to-cosmic-blue text-white rounded-full text-xl font-semibold hover:scale-105 transition-transform duration-300 glow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Let's Start Learning
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
