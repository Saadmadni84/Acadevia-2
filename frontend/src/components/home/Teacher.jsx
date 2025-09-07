"use client";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

export default function Teachers() {
  const teachers = [
    {
      name: "Dr. Sarah Cosmos",
      subject: "Mathematics & Physics",
      rating: 4.9,
      students: "5k+",
      image: "👩‍🚀",
      specialty: "Quantum Mathematics",
    },
    {
      name: "Prof. James Stellar",
      subject: "Science & Chemistry",
      rating: 4.8,
      students: "4.5k+",
      image: "👨‍🔬",
      specialty: "Space Chemistry",
    },
    {
      name: "Ms. Luna Galaxy",
      subject: "Language Arts",
      rating: 4.9,
      students: "3.8k+",
      image: "👩‍🏫",
      specialty: "Creative Writing",
    },
    {
      name: "Mr. Mars Explorer",
      subject: "History & Geography",
      rating: 4.7,
      students: "3.2k+",
      image: "🧑‍🏫",
      specialty: "Ancient Civilizations",
    },
  ];

  return (
    <section id="teachers" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Meet Your Space Guides</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Learn from the best educators in the galaxy
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teachers.map((teacher, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-dark-card rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="text-6xl mb-4">{teacher.image}</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">
                {teacher.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                {teacher.subject}
              </p>
              <p className="text-sm text-cosmic-purple mb-4">
                {teacher.specialty}
              </p>
              <div className="flex items-center justify-center space-x-2 mb-4">
                <FaStar className="text-yellow-400" />
                <span className="font-semibold text-gray-800 dark:text-white">
                  {teacher.rating}
                </span>
                <span className="text-gray-500 dark:text-gray-500">
                  • {teacher.students}
                </span>
              </div>
              <button className="px-4 py-2 bg-cosmic-purple/10 text-cosmic-purple rounded-lg font-medium hover:bg-cosmic-purple/20 transition-colors">
                View Profile
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
