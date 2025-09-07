"use client";
import { motion } from "framer-motion";
import { FaRocket, FaStar, FaGraduationCap } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-6"
          >
            <div className="flex items-center space-x-2 bg-cosmic-purple/20 rounded-full px-4 py-2">
              <FaStar className="text-yellow-400" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                #1 Gamified Learning Platform
              </span>
            </div>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-gradient">Learn, Play, and Reach</span>
            <br />
            <span className="text-gray-800 dark:text-white">
              for the Stars!
            </span>
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of young explorers on an educational journey through
            the cosmos. Earn points, unlock achievements, and become a knowledge
            astronaut!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-cosmic-purple to-cosmic-blue text-white rounded-full font-semibold flex items-center justify-center space-x-2 glow"
            >
              <FaRocket />
              <span>Start Your Journey</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white dark:bg-dark-card border-2 border-cosmic-purple text-cosmic-purple rounded-full font-semibold flex items-center justify-center space-x-2"
            >
              <FaGraduationCap />
              <span>Browse Courses</span>
            </motion.button>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <h3 className="text-3xl font-bold text-cosmic-purple">10K+</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Active Learners
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-center"
            >
              <h3 className="text-3xl font-bold text-cosmic-blue">500+</h3>
              <p className="text-gray-600 dark:text-gray-400">Space Courses</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-center"
            >
              <h3 className="text-3xl font-bold text-cosmic-pink">100+</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Expert Teachers
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
