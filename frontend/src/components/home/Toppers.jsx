"use client";
import { motion } from "framer-motion";
import { FaTrophy, FaMedal, FaCrown } from "react-icons/fa";
import React from "react";

export default function Toppers() {
  const toppers = [
    {
      rank: 1,
      name: "Arjun Astronaut",
      points: "12,450",
      level: "Galaxy Master",
      icon: FaCrown,
      color: "text-yellow-400",
      avatar: "🧑‍🚀",
    },
    {
      rank: 2,
      name: "Priya Planetary",
      points: "11,200",
      level: "Star Commander",
      icon: FaTrophy,
      color: "text-gray-400",
      avatar: "👩‍🚀",
    },
    {
      rank: 3,
      name: "Rohan Rocket",
      points: "10,800",
      level: "Space Captain",
      icon: FaMedal,
      color: "text-orange-600",
      avatar: "🧑‍🚀",
    },
  ];

  const otherToppers = [
    { rank: 4, name: "Simran Stellar", points: "9,500", avatar: "👧" },
    { rank: 5, name: "Dev Cosmos", points: "9,200", avatar: "👦" },
    { rank: 6, name: "Ananya Aurora", points: "8,900", avatar: "👧" },
    { rank: 7, name: "Karan Comet", points: "8,600", avatar: "👦" },
    { rank: 8, name: "Nisha Nebula", points: "8,300", avatar: "👧" },
  ];

  return (
    <section id="toppers" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">State Space Champions</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Meet our brightest stars leading the leaderboard
          </p>
        </motion.div>

        {/* Top 3 Podium */}
        <div className="flex justify-center items-end mb-12 gap-4">
          {/* 2nd Place */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-lg mb-4">
              {React.createElement(toppers[1].icon, {
                className: `text-4xl ${toppers[1].color} mb-2`,
              })}
              <div className="text-5xl mb-2">{toppers[1].avatar}</div>
              <h3 className="font-bold text-gray-800 dark:text-white">
                {toppers[1].name}
              </h3>
              <p className="text-cosmic-purple font-semibold">
                {toppers[1].points} pts
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {toppers[1].level}
              </p>
            </div>
            <div className="h-32 w-24 bg-gray-300 dark:bg-gray-700 rounded-t-lg mx-auto flex items-center justify-center">
              <span className="text-3xl font-bold text-gray-600 dark:text-gray-300">
                2
              </span>
            </div>
          </motion.div>

          {/* 1st Place */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 dark:from-yellow-900 dark:to-yellow-800 rounded-xl p-8 shadow-xl mb-4 transform scale-110">
              {React.createElement(toppers[0].icon, {
                className: `text-5xl ${toppers[0].color} mb-2`,
              })}
              <div className="text-6xl mb-2">{toppers[0].avatar}</div>
              <h3 className="font-bold text-xl text-gray-800 dark:text-white">
                {toppers[0].name}
              </h3>
              <p className="text-cosmic-purple font-bold text-lg">
                {toppers[0].points} pts
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {toppers[0].level}
              </p>
            </div>
            <div className="h-40 w-28 bg-yellow-400 dark:bg-yellow-600 rounded-t-lg mx-auto flex items-center justify-center">
              <span className="text-4xl font-bold text-white">1</span>
            </div>
          </motion.div>

          {/* 3rd Place */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-lg mb-4">
              {React.createElement(toppers[2].icon, {
                className: `text-4xl ${toppers[2].color} mb-2`,
              })}
              <div className="text-5xl mb-2">{toppers[2].avatar}</div>
              <h3 className="font-bold text-gray-800 dark:text-white">
                {toppers[2].name}
              </h3>
              <p className="text-cosmic-purple font-semibold">
                {toppers[2].points} pts
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {toppers[2].level}
              </p>
            </div>
            <div className="h-24 w-24 bg-orange-400 dark:bg-orange-600 rounded-t-lg mx-auto flex items-center justify-center">
              <span className="text-3xl font-bold text-white">3</span>
            </div>
          </motion.div>
        </div>

        {/* Other Toppers List */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto bg-white dark:bg-dark-card rounded-xl p-6 shadow-lg"
        >
          <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">
            Other Star Performers
          </h3>
          <div className="space-y-3">
            {otherToppers.map((topper, index) => (
              <motion.div
                key={topper.rank}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <span className="text-2xl font-bold text-gray-500 dark:text-gray-400 w-8">
                    {topper.rank}
                  </span>
                  <span className="text-3xl">{topper.avatar}</span>
                  <span className="font-semibold text-gray-800 dark:text-white">
                    {topper.name}
                  </span>
                </div>
                <span className="font-semibold text-cosmic-purple">
                  {topper.points} pts
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
