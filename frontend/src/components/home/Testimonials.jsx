"use client";
import { motion } from "framer-motion";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Rahul Kumar",
      age: "12 years",
      avatar: "👦",
      rating: 5,
      text: "Acadevia made learning so fun! I love earning points and competing with friends. The space theme is super cool!",
      achievement: "Top Scorer in Mathematics",
    },
    {
      name: "Anita Sharma",
      age: "Parent",
      avatar: "👩",
      rating: 5,
      text: "My daughter's grades improved significantly after joining Acadevia. She actually looks forward to studying now!",
      achievement: "Parent of Star Student",
    },
    {
      name: "Vikram Singh",
      age: "14 years",
      avatar: "🧑",
      rating: 5,
      text: "The AI mentors are amazing! They help me understand difficult concepts easily. Best learning platform ever!",
      achievement: "Science Champion 2024",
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
            <span className="text-gradient">What Our Space Explorers Say</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Hear from our community of learners and parents
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-lg relative"
            >
              <FaQuoteLeft className="text-4xl text-cosmic-purple/20 absolute top-6 right-6" />

              <div className="flex items-center space-x-4 mb-4">
                <span className="text-5xl">{testimonial.avatar}</span>
                <div>
                  <h3 className="font-bold text-gray-800 dark:text-white">
                    {testimonial.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {testimonial.age}
                  </p>
                </div>
              </div>

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400" />
                ))}
              </div>

              <p className="text-gray-700 dark:text-gray-300 mb-4 italic">
                "{testimonial.text}"
              </p>

              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm font-semibold text-cosmic-purple">
                  🏆 {testimonial.achievement}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
