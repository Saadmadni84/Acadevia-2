"use client";
import { motion } from "framer-motion";
import {
  FaRobot,
  FaGamepad,
  FaChartLine,
  FaUsers,
  FaMedal,
  FaLightbulb,
} from "react-icons/fa";

export default function Features() {
  const features = [
    {
      icon: FaRobot,
      title: "AI-Powered Mentors",
      description:
        "Get personalized guidance from smart AI tutors available 24/7",
      color: "from-blue-400 to-blue-600",
    },
    {
      icon: FaGamepad,
      title: "Gamified Learning",
      description: "Learn through interactive games and earn rewards",
      color: "from-purple-400 to-purple-600",
    },
    {
      icon: FaChartLine,
      title: "Live Progress Tracking",
      description: "Monitor your learning journey with detailed analytics",
      color: "from-green-400 to-green-600",
    },
    {
      icon: FaUsers,
      title: "Community Learning",
      description: "Connect with peers and learn together",
      color: "from-pink-400 to-pink-600",
    },
    {
      icon: FaMedal,
      title: "Achievements & Badges",
      description: "Unlock special rewards and showcase your accomplishments",
      color: "from-yellow-400 to-yellow-600",
    },
    {
      icon: FaLightbulb,
      title: "Adaptive Curriculum",
      description: "Personalized learning paths that adapt to your pace",
      color: "from-orange-400 to-orange-600",
    },
  ];

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Why Choose Acadevia?</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Discover what makes our platform out of this world
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cosmic-purple to-cosmic-blue rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300" />

              <div className="relative bg-white dark:bg-dark-card rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div
                  className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-4`}
                >
                  <feature.icon className="text-3xl text-white" />
                </div>

                <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">
                  {feature.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
