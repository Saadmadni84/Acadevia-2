"use client";
import { motion } from "framer-motion";
import { FaShoppingCart, FaStar } from "react-icons/fa";

export default function Shop() {
  const products = [
    {
      name: "Space Explorer Backpack",
      price: "₹1,299",
      image: "🎒",
      rating: 4.8,
      category: "Accessories",
    },
    {
      name: "Galaxy Notebook Set",
      price: "₹399",
      image: "📚",
      rating: 4.9,
      category: "Stationery",
    },
    {
      name: "Astronaut T-Shirt",
      price: "₹599",
      image: "👕",
      rating: 4.7,
      category: "Apparel",
    },
    {
      name: "Solar System Poster",
      price: "₹299",
      image: "🖼️",
      rating: 4.6,
      category: "Decor",
    },
    {
      name: "Rocket Pencil Box",
      price: "₹249",
      image: "✏️",
      rating: 4.8,
      category: "Stationery",
    },
    {
      name: "Space Science Kit",
      price: "₹1,999",
      image: "🔬",
      rating: 5.0,
      category: "Educational",
    },
  ];

  return (
    <section id="shop" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Space Store</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Get your cosmic learning gear and goodies
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-dark-card rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="h-48 bg-gradient-to-br from-cosmic-purple/10 to-cosmic-blue/10 flex items-center justify-center">
                <span className="text-8xl">{product.image}</span>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white">
                    {product.name}
                  </h3>
                  <span className="text-xs bg-cosmic-purple/10 text-cosmic-purple px-2 py-1 rounded">
                    {product.category}
                  </span>
                </div>

                <div className="flex items-center mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={
                          i < Math.floor(product.rating)
                            ? "text-yellow-400"
                            : "text-gray-300"
                        }
                        size={14}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                    ({product.rating})
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-cosmic-purple">
                    {product.price}
                  </span>
                  <button className="p-3 bg-cosmic-purple text-white rounded-lg hover:bg-cosmic-purple/80 transition-colors">
                    <FaShoppingCart />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
