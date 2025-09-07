"use client";
import dynamic from "next/dynamic";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import Hero from "@/components/home/Hero";
import Dashboard from "@/components/home/Dashboard";
import Courses from "@/components/home/Courses";
import Testimonials from "@/components/home/Testimonials";
import Teachers from "@/components/home/Teacher";
import Toppers from "@/components/home/Toppers";
import Shop from "@/components/home/Shop";
import Features from "@/components/home/Features";

const SolarSystem = dynamic(() => import("@/components/three/SolarSystem"), {
  ssr: false,
  loading: () => <div className="fixed inset-0 bg-black" />,
});

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-gray-50 dark:bg-dark-bg">
      <div className="fixed inset-0 z-0">
        <SolarSystem interactive={true} />
      </div>

      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <Dashboard />
          <Courses />
          <Features />
          <Teachers />
          <Toppers />
          <Testimonials />
          <Shop />
        </main>
        <Footer />
      </div>
    </div>
  );
}
