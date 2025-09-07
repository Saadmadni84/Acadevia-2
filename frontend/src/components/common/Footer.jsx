"use client";
import {
  FaRocket,
  FaTwitter,
  FaLinkedin,
  FaGithub,
  FaInstagram,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative bg-white dark:bg-dark-card border-t border-gray-200 dark:border-dark-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <FaRocket className="text-3xl text-cosmic-purple" />
              <span className="text-2xl font-bold text-gradient">Acadevia</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              Embark on a cosmic journey of knowledge and unlock your potential
              among the stars.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-gray-800 dark:text-white">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-cosmic-purple"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-cosmic-purple"
                >
                  Courses
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-cosmic-purple"
                >
                  Teachers
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-cosmic-purple"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-gray-800 dark:text-white">
              Resources
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-cosmic-purple"
                >
                  Study Materials
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-cosmic-purple"
                >
                  AI Mentors
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-cosmic-purple"
                >
                  Community
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-cosmic-purple"
                >
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-gray-800 dark:text-white">
              Connect With Us
            </h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-2xl text-gray-600 dark:text-gray-400 hover:text-cosmic-purple transition-colors"
              >
                <FaTwitter />
              </a>
              <a
                href="#"
                className="text-2xl text-gray-600 dark:text-gray-400 hover:text-cosmic-purple transition-colors"
              >
                <FaLinkedin />
              </a>
              <a
                href="#"
                className="text-2xl text-gray-600 dark:text-gray-400 hover:text-cosmic-purple transition-colors"
              >
                <FaGithub />
              </a>
              <a
                href="#"
                className="text-2xl text-gray-600 dark:text-gray-400 hover:text-cosmic-purple transition-colors"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-dark-border text-center">
          <p className="text-gray-600 dark:text-gray-400">
            © 2024 Academvia. All rights reserved. | Made with 💜 for future
            astronauts of knowledge
          </p>
        </div>
      </div>
    </footer>
  );
}
