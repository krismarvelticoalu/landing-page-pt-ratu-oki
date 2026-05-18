"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

// Shared animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function Home() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(2);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    if (targetId === "tentang-kami") return;
    
    if (targetId === "beranda") {
      if (window.location.pathname === "/") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const element = document.getElementById(targetId);
    if (element) {
      e.preventDefault();
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? -1 : index);
  };

  const faqs = [
    { question: "Lorem ipsum dolor sit amet, consectetur adipiscing?", answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." },
    { question: "Lorem ipsum dolor sit amet, consectetur adipiscing?", answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." },
    { question: "Lorem ipsum dolor sit amet, consectetur adipiscing?", answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." },
    { question: "Lorem ipsum dolor sit amet, consectetur adipiscing?", answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." }
  ];

  return (
    <main className="min-h-screen bg-white overflow-hidden">
      
      {/* Hero Section */}
      <div className="relative min-h-screen w-full bg-black font-sans">
        {/* Background Image Layer with Blur and Opacity */}
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-[3px]"
          style={{ backgroundImage: "url('/heroBackground.png')" }}
        ></motion.div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          {/* Navigation */}
          <motion.nav 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="flex items-center justify-between py-8"
          >
            <div className="flex items-center">
              <span className="text-2xl font-bold tracking-tight text-white">
                PT Ratu <span className="text-[#D4A373]">Oki</span>
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="/" onClick={(e) => handleSmoothScroll(e, "beranda")} className="text-base font-medium text-white hover:text-gray-200 transition">
                Beranda
              </a>
              <a href="#keuntungan" onClick={(e) => handleSmoothScroll(e, "keuntungan")} className="text-base font-medium text-white hover:text-gray-200 transition">
                Keuntungan
              </a>
              <a href="#faqs" onClick={(e) => handleSmoothScroll(e, "faqs")} className="text-base font-medium text-white hover:text-gray-200 transition">
                FAQs
              </a>
              <Link href="#tentang-kami" className="text-base font-medium text-white hover:text-gray-200 transition">
                Tentang Kami
              </Link>
              <button className="rounded-full bg-[#D4A373] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#c39162] transition transform hover:scale-105">
                Beli Sekarang
              </button>
            </div>
          </motion.nav>

          {/* Hero Content */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex min-h-[calc(100vh-100px)] items-center pb-20"
          >
            <div className="max-w-xl">
              <motion.h1 variants={fadeUp} className="text-5xl font-bold tracking-tight text-white sm:text-[3.5rem] sm:leading-tight">
                PT Ratu <span className="text-[#D4A373]">Oki</span>
              </motion.h1>
              <motion.p variants={fadeUp} className="mt-4 text-2xl leading-snug text-white max-w-md">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit,
              </motion.p>
              <motion.div variants={fadeUp} className="mt-8">
                <button className="rounded-full bg-[#D4A373] px-8 py-3.5 text-xl font-bold text-white shadow-sm hover:bg-[#c39162] transition transform hover:scale-105">
                  Beli Sekarang
                </button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Keuntungan & Manfaat Section */}
      <section id="keuntungan" className="bg-white min-h-screen flex flex-col justify-center py-24">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="mx-auto max-w-7xl px-6 lg:px-8 w-full"
        >
          <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:gap-x-16 items-start">
            
            {/* Left Column: Keuntungan */}
            <motion.div variants={fadeUp} className="flex flex-col">
              <h2 className="text-4xl font-bold tracking-tight text-black sm:text-5xl mb-6">
                Keuntungan
              </h2>
              <p className="text-lg leading-8 text-black mb-10">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <div className="relative w-full aspect-[4/3] sm:aspect-[3/2] rounded-xl overflow-hidden shadow-lg">
                <Image 
                  src="/keuntunganSecond.png" 
                  alt="Keuntungan" 
                  fill
                  className="object-cover transform hover:scale-105 transition duration-700"
                />
              </div>
            </motion.div>

            {/* Right Column: Manfaat */}
            <motion.div variants={fadeUp} className="flex flex-col">
              <div className="relative w-full aspect-[4/3] sm:aspect-[3/2] mb-10 rounded-xl overflow-hidden shadow-lg">
                <Image 
                  src="/keuntunganFirst.jpeg" 
                  alt="Manfaat" 
                  fill
                  className="object-cover transform hover:scale-105 transition duration-700"
                />
              </div>
              <h2 className="text-4xl font-bold tracking-tight text-black sm:text-5xl mb-6">
                Manfaat
              </h2>
              <p className="text-lg leading-8 text-black">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </motion.div>

          </div>
        </motion.div>
      </section>

      {/* Testimony Section */}
      <section className="bg-gradient-to-br from-[#12301c] to-[#1f5733] min-h-screen flex flex-col justify-center py-24">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="mx-auto max-w-7xl px-6 lg:px-8 w-full"
        >
          <motion.h2 variants={fadeUp} className="text-center text-4xl font-bold tracking-tight text-white sm:text-5xl mb-16">
            Testimony
          </motion.h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            
            {/* Testimony Cards */}
            {[47, 11, 12].map((imgId, idx) => (
              <motion.div key={idx} variants={fadeUp} className="flex flex-col items-center bg-gray-50 rounded-2xl p-8 shadow-xl hover:-translate-y-2 transition-transform duration-300">
                <div className="relative w-28 h-28 mb-6 rounded-full border-2 border-[#1f5733] overflow-hidden p-1">
                  <img 
                    src={`https://i.pravatar.cc/150?img=${imgId}`} 
                    alt={`Avatar ${idx + 1}`} 
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <h3 className="text-2xl font-bold text-black mb-4">Name</h3>
                <p className="text-center text-gray-700 leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
              </motion.div>
            ))}

          </div>
        </motion.div>
      </section>

      {/* FaQ Section */}
      {/* Changed justify-center to explicit top padding so expanding FAQ doesn't shift the whole layout */}
      <section id="faqs" className="bg-white min-h-screen flex flex-col pt-32 pb-24">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="mx-auto max-w-7xl px-6 lg:px-8 w-full"
        >
          <motion.h2 variants={fadeUp} className="text-center text-4xl font-bold tracking-tight text-black sm:text-5xl mb-16">
            FAQs
          </motion.h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            
            {/* FAQ Items (Left side) */}
            <motion.div variants={fadeUp} className="lg:col-span-2 flex flex-col gap-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-[#eef7f0] rounded-2xl overflow-hidden">
                  <button 
                    onClick={() => toggleFaq(index)}
                    className="w-full font-medium text-lg text-black flex items-center justify-start gap-4 p-5 text-left hover:bg-[#e4f1e6] transition-colors"
                  >
                    <motion.div
                      animate={{ rotate: openFaqIndex === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0 bg-white rounded-full p-1"
                    >
                      <ChevronDown className="w-5 h-5 text-[#1f5733]" />
                    </motion.div>
                    <span>{faq.question}</span>
                  </button>
                  <AnimatePresence>
                    {openFaqIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-5 pb-5 pl-[4.25rem] text-black leading-relaxed">
                          <p>{faq.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </motion.div>

            {/* Right Side Card */}
            <motion.div variants={fadeUp} className="bg-[#eef7f0] rounded-3xl p-10 flex flex-col items-center text-center lg:mt-0 mt-8 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-2xl font-bold text-black mb-4">
                Do you have more questions?
              </h3>
              <p className="text-black mb-8 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit
              </p>
              <button className="rounded-full bg-[#D4A373] px-8 py-3.5 text-xl font-bold text-white shadow-sm hover:bg-[#c39162] transition transform hover:scale-105">
                Hubungi Kami
              </button>
            </motion.div>

          </div>
        </motion.div>
      </section>

      {/* Footer Section */}
      <footer className="bg-[#0b1121] pt-20 pb-10">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mx-auto max-w-7xl px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            
            {/* Column 1: Logo & Description */}
            <motion.div variants={fadeUp} className="flex flex-col md:col-span-2">
              <span className="text-2xl font-bold tracking-tight text-white mb-6">
                PT Ratu <span className="text-[#D4A373]">Oki</span>
              </span>
              <p className="text-gray-400 leading-relaxed max-w-sm text-sm">
                Pusat jual-beli, pemasokan, dan distribusi vanila berkualitas tinggi.
              </p>
            </motion.div>

            {/* Column 2: Navigasi */}
            <motion.div variants={fadeUp} className="flex flex-col">
              <h3 className="text-white font-semibold mb-6">Navigasi</h3>
              <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                <a href="/" onClick={(e) => handleSmoothScroll(e, "beranda")} className="text-gray-400 hover:text-white transition text-sm">
                  Beranda
                </a>
                <a href="#faqs" onClick={(e) => handleSmoothScroll(e, "faqs")} className="text-gray-400 hover:text-white transition text-sm">
                  FAQs
                </a>
                <a href="#keuntungan" onClick={(e) => handleSmoothScroll(e, "keuntungan")} className="text-gray-400 hover:text-white transition text-sm">
                  Keuntungan
                </a>
                <Link href="#tentang-kami" className="text-gray-400 hover:text-white transition text-sm">
                  Tentang Kami
                </Link>
              </div>
            </motion.div>

            {/* Column 3: Kontak */}
            <motion.div variants={fadeUp} className="flex flex-col">
              <h3 className="text-white font-semibold mb-6">Kontak</h3>
              <div className="flex flex-col gap-4 text-sm">
                <span className="text-gray-400">+62 812 3456 7890</span>
                <span className="text-gray-400">info@ratuoki.com</span>
              </div>
            </motion.div>

          </div>

          {/* Bottom Copyright */}
          <motion.div variants={fadeUp} className="pt-8 border-t border-gray-800/80 flex justify-center">
            <p className="text-gray-500 text-xs text-center">
              &copy; 2026 PT Ratu Oki. All rights reserved.
            </p>
          </motion.div>
        </motion.div>
      </footer>

    </main>
  );
}
