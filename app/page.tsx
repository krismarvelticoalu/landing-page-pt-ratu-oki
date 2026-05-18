"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";

// Shared animation variants
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function Home() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(2);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    setIsMobileMenuOpen(false);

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
      <div className="relative min-h-[120vh] w-full bg-black font-sans">
        {/* Background Image Layer with Blur and Opacity */}
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-[3px]"
          style={{ backgroundImage: "url('/heroBackground.jpg')" }}
        ></motion.div>

        <div className="relative z-10 mx-auto max-w-7xl w-[90%] md:w-[80%]">
          {/* Navigation */}
          <motion.nav 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="flex items-center justify-between py-8"
          >
            <div className="flex items-center">
              <a href="/" onClick={(e) => handleSmoothScroll(e, "beranda")} className="text-xl font-bold tracking-tight text-white hover:opacity-80 transition cursor-pointer">
                PT Ratu <span className="text-[#D4A373]">Oki</span>
              </a>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="/" onClick={(e) => handleSmoothScroll(e, "beranda")} className="text-sm font-medium text-white hover:text-gray-200 transition">
                Beranda
              </a>
              <a href="#tentang-kami" onClick={(e) => handleSmoothScroll(e, "tentang-kami")} className="text-sm font-medium text-white hover:text-gray-200 transition">
                Tentang Kami
              </a>  
              <a href="#keuntungan" onClick={(e) => handleSmoothScroll(e, "keuntungan")} className="text-sm font-medium text-white hover:text-gray-200 transition">
                Keuntungan
              </a>
              <a href="#faqs" onClick={(e) => handleSmoothScroll(e, "faqs")} className="text-sm font-medium text-white hover:text-gray-200 transition">
                FAQs
              </a>
              <button className="whitespace-nowrap rounded-full bg-[#D4A373] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#c39162] transition transform hover:scale-105">
                Hubungi Kami
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-white hover:text-[#D4A373] transition p-2 focus:outline-none"
              >
                {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </motion.nav>

          {/* Mobile Menu Dropdown */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="md:hidden absolute top-[85px] left-0 right-0 mx-auto w-[90%] bg-[#12301c]/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden z-50 border border-white/10"
              >
                <div className="flex flex-col p-6 space-y-6">
                  <a href="/" onClick={(e) => handleSmoothScroll(e, "beranda")} className="text-base font-medium text-white hover:text-[#D4A373] transition px-2">
                    Beranda
                  </a>
                  <div className="h-px w-full bg-white/10"></div>
                  <a href="#tentang-kami" onClick={(e) => handleSmoothScroll(e, "tentang-kami")} className="text-base font-medium text-white hover:text-[#D4A373] transition px-2">
                    Tentang Kami
                  </a>
                  <div className="h-px w-full bg-white/10"></div>
                  <a href="#keuntungan" onClick={(e) => handleSmoothScroll(e, "keuntungan")} className="text-base font-medium text-white hover:text-[#D4A373] transition px-2">
                    Keuntungan
                  </a>
                  <div className="h-px w-full bg-white/10"></div>
                  <a href="#faqs" onClick={(e) => handleSmoothScroll(e, "faqs")} className="text-base font-medium text-white hover:text-[#D4A373] transition px-2">
                    FAQs
                  </a>
                  <button className="w-full whitespace-nowrap rounded-full bg-[#D4A373] px-6 py-4 mt-2 text-base font-bold text-white shadow-sm hover:bg-[#c39162] transition transform hover:scale-105">
                    Hubungi Kami
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Hero Content */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex min-h-[calc(100vh-100px)] items-center pb-20"
          >
            <div className="max-w-xl">
              <motion.h1 variants={fadeUp} className="text-4xl font-bold tracking-tight text-white sm:text-5xl sm:leading-tight">
                PT Ratu <span className="text-[#D4A373]">Oki</span>
              </motion.h1>
              <motion.p variants={fadeUp} className="mt-4 text-xl leading-snug text-white max-w-md">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit,
              </motion.p>
              <motion.div variants={fadeUp} className="mt-8">
                <button className="whitespace-nowrap rounded-full bg-[#D4A373] px-8 py-3.5 text-lg font-bold text-white shadow-sm hover:bg-[#c39162] transition transform hover:scale-105">
                  Hubungi Kami
                </button>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Smooth Color Transition to Tentang Kami */}
        <div className="absolute bottom-0 left-0 right-0 flex flex-col z-10 pointer-events-none">
          <div className="w-full h-[50vh] bg-gradient-to-t from-[#12301c] via-[#12301c]/50 to-[#12301c]/0"></div>
          <div className="w-full h-16 bg-[#12301c]"></div>
        </div>
      </div>

      {/* Tentang Kami Section */}
      <section id="tentang-kami" className="relative z-20 -mt-8 pt-8 bg-gradient-to-b from-[#12301c] to-[#1f5733] min-h-screen flex flex-col justify-center py-24 overflow-hidden">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="mx-auto max-w-7xl w-[90%] md:w-[80%] relative z-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-16 lg:gap-x-16 items-center">
            
            {/* Left Content */}
            <div className="flex flex-col lg:pr-12">
              <div className="flex items-center gap-6 mb-10">
                <motion.div variants={fadeUp} className="relative w-20 h-20 sm:w-[5.5rem] sm:h-[5.5rem] rounded-full overflow-hidden shrink-0 border-2 border-[#D4A373]/30 shadow-lg">
                  <Image src="/companyProfilePicture.png" alt="Company Profile" fill className="object-cover" />
                </motion.div>
                <motion.h2 variants={fadeUp} className="text-3xl font-bold text-white sm:text-4xl tracking-tight">
                  Tentang Kami
                </motion.h2>
              </div>
              <motion.p variants={fadeUp} className="text-base leading-[1.8] text-white/95 mb-8">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent pellentesque, arcu ac faucibus commodo, mauris felis facilisis purus, vitae rhoncus tellus sem at erat. Cras convallis et nibh eu elementum. In euismod auctor dolor eu laoreet.
              </motion.p>
              <motion.p variants={fadeUp} className="text-base leading-[1.8] text-white/95">
                Curabitur scelerisque dolor justo, vitae accumsan sapien fringilla sit amet. Morbi quis placerat lectus. Sed vel efficitur felis. Phasellus gravida, ante eget eleifend lacinia, nulla arcu molestie nulla, quis interdum est nisl in est. Suspendisse gravida sapien et nulla fringilla aliquet. Nullam congue cursus augue, non sodales ante finibus ac.
              </motion.p>
            </div>

            {/* Right Image */}
            <motion.div variants={fadeUp} className="relative w-[90%] sm:w-[80%] lg:w-[85%] xl:w-[75%] mx-auto aspect-[4/3] sm:aspect-square lg:aspect-[4/5] xl:aspect-[3/4] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] mt-8 lg:mt-0 transform hover:-translate-y-2 transition duration-700 border border-white/10 group">
              <Image 
                src="/tentangKami.png" 
                alt="Tentang Kami" 
                fill
                className="object-cover group-hover:scale-105 transition duration-700"
              />
            </motion.div>

          </div>
        </motion.div>
      </section>

      {/* Keuntungan & Manfaat Section */}
      <section id="keuntungan" className="bg-white min-h-screen flex flex-col justify-center py-24">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="mx-auto max-w-7xl w-[90%] md:w-[80%]"
        >
          <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:gap-x-16 items-start">
            
            {/* Left Column: Keuntungan */}
            <motion.div variants={fadeUp} className="flex flex-col">
              <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl mb-6">
                Keuntungan
              </h2>
              <p className="text-base leading-8 text-black mb-10">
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
              <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl mb-6">
                Manfaat
              </h2>
              <p className="text-base leading-8 text-black">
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
          className="mx-auto max-w-7xl w-[90%] md:w-[80%]"
        >
          <motion.h2 variants={fadeUp} className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl mb-16">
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
                <h3 className="text-xl font-bold text-black mb-4">Name</h3>
                <p className="text-center text-sm text-gray-700 leading-relaxed">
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
          className="mx-auto max-w-7xl w-[90%] md:w-[80%]"
        >
          <motion.h2 variants={fadeUp} className="text-center text-3xl font-bold tracking-tight text-black sm:text-4xl mb-16">
            FAQs
          </motion.h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            
            {/* FAQ Items (Left side) */}
            <motion.div variants={fadeUp} className="lg:col-span-2 flex flex-col gap-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-[#eef7f0] rounded-2xl overflow-hidden">
                  <button 
                    onClick={() => toggleFaq(index)}
                    className="w-full font-medium text-base text-black flex items-center justify-start gap-4 p-5 text-left hover:bg-[#e4f1e6] transition-colors"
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
                        <div className="px-5 pb-5 pl-[4.25rem] text-sm text-black leading-relaxed">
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
              <h3 className="text-xl font-bold text-black mb-4">
                Do you have more questions?
              </h3>
              <p className="text-sm text-black mb-8 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit
              </p>
              <button className="whitespace-nowrap rounded-full bg-[#D4A373] px-8 py-3.5 text-lg font-bold text-white shadow-sm hover:bg-[#c39162] transition transform hover:scale-105">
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
          className="mx-auto max-w-7xl w-[90%] md:w-[80%]"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            
            {/* Column 1: Logo & Description */}
            <motion.div variants={fadeUp} className="flex flex-col md:col-span-2">
              <a href="/" onClick={(e) => handleSmoothScroll(e, "beranda")} className="text-xl font-bold tracking-tight text-white mb-6 hover:opacity-80 transition cursor-pointer w-fit">
                PT Ratu <span className="text-[#D4A373]">Oki</span>
              </a>
              <p className="text-gray-400 leading-relaxed max-w-sm text-xs">
                Pusat jual-beli, pemasokan, dan distribusi vanila berkualitas tinggi.
              </p>
            </motion.div>

            {/* Column 2: Navigasi */}
            <motion.div variants={fadeUp} className="flex flex-col">
              <h3 className="text-white font-semibold mb-6">Navigasi</h3>
              <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                <a href="/" onClick={(e) => handleSmoothScroll(e, "beranda")} className="text-gray-400 hover:text-white transition text-xs">
                  Beranda
                </a>
                <a href="#faqs" onClick={(e) => handleSmoothScroll(e, "faqs")} className="text-gray-400 hover:text-white transition text-xs">
                  FAQs
                </a>
                <a href="#keuntungan" onClick={(e) => handleSmoothScroll(e, "keuntungan")} className="text-gray-400 hover:text-white transition text-xs">
                  Keuntungan
                </a>
                <a href="#tentang-kami" onClick={(e) => handleSmoothScroll(e, "tentang-kami")} className="text-gray-400 hover:text-white transition text-xs">
                  Tentang Kami
                </a>
              </div>
            </motion.div>

            {/* Column 3: Kontak */}
            <motion.div variants={fadeUp} className="flex flex-col">
              <h3 className="text-white font-semibold mb-6">Kontak</h3>
              <div className="flex flex-col gap-4 text-xs">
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
