"use client";
import { motion } from "framer-motion";
import { FaTrophy, FaStar, FaFire, FaRocket } from "react-icons/fa";

export default function Dashboard() {
  const stats = [
    {
      icon: FaStar,
      label: "Total Points",
      value: "2,450",
      color: "text-yellow-400",
    },
    {
      icon: FaTrophy,
      label: "Achievements",
      value: "15",
      color: "text-cosmic-purple",
    },
    { icon: FaFire, label: "Day Streak", value: "7", color: "text-orange-500" },
    {
      icon: FaRocket,
      label: "Rank",
      value: "Star Explorer",
      color: "text-cosmic-blue",
    },
  ];

  return (
    <section id="dashboard" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Your Space Station</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Track your learning progress and achievements
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <stat.icon className={`text-4xl ${stat.color} mb-4`} />
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                {stat.value}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-dark-card rounded-xl p-8 shadow-lg"
        >
          <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
            Recent Activity
          </h3>
          <div className="space-y-4">
            {[
              { course: "Mathematics Galaxy", progress: 75, points: "+50" },
              { course: "Science Nebula", progress: 60, points: "+35" },
              { course: "Language Constellation", progress: 90, points: "+80" },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800 dark:text-white">
                    {activity.course}
                  </h4>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2">
                    <div
                      className="bg-gradient-to-r from-cosmic-purple to-cosmic-blue h-2 rounded-full"
                      style={{ width: `${activity.progress}%` }}
                    />
                  </div>
                </div>
                <span className="ml-4 font-semibold text-green-500">
                  {activity.points}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
