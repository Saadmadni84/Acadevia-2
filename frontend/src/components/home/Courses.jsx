"use client";
import { motion } from "framer-motion";
import {
  FaBook,
  FaFlask,
  FaCalculator,
  FaGlobeAmericas,
  FaPalette,
  FaMusic,
} from "react-icons/fa";

export default function Courses() {
  const courses = [
    {
      icon: FaCalculator,
      title: "Mathematics Galaxy",
      description: "Explore the universe of numbers and equations",
      level: "Beginner to Advanced",
      students: "2.5k",
      color: "from-blue-400 to-blue-600",
    },
    {
      icon: FaFlask,
      title: "Science Nebula",
      description: "Discover the mysteries of the cosmic laboratory",
      level: "All Levels",
      students: "3.2k",
      color: "from-purple-400 to-purple-600",
    },
    {
      icon: FaBook,
      title: "Language Constellation",
      description: "Navigate through the stars of communication",
      level: "Beginner",
      students: "1.8k",
      color: "from-pink-400 to-pink-600",
    },
    {
      icon: FaGlobeAmericas,
      title: "History Cosmos",
      description: "Time travel through civilizations",
      level: "Intermediate",
      students: "1.5k",
      color: "from-green-400 to-green-600",
    },
    {
      icon: FaPalette,
      title: "Art Asteroid Belt",
      description: "Create your own universe of creativity",
      level: "All Levels",
      students: "2.1k",
      color: "from-orange-400 to-orange-600",
    },
    {
      icon: FaMusic,
      title: "Music Milky Way",
      description: "Compose melodies that echo in space",
      level: "Beginner",
      students: "1.9k",
      color: "from-indigo-400 to-indigo-600",
    },
  ];

  return (
    <section id="courses" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Explore Our Course Universe</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Choose your learning path and start your cosmic adventure
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-dark-card rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div
                className={`h-32 bg-gradient-to-r ${course.color} flex items-center justify-center`}
              >
                <course.icon className="text-6xl text-white" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">
                  {course.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {course.description}
                </p>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm text-gray-500 dark:text-gray-500">
                    {course.level}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-500">
                    {course.students} students
                  </span>
                </div>
                <button className="w-full py-2 bg-gradient-to-r from-cosmic-purple to-cosmic-blue text-white rounded-lg font-semibold hover:opacity-90 transition-opacity">
                  Start Learning
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
