"use client";

import { motion } from "motion/react";
import Image from "next/image";

const SustainableLiving = () => {
  return (
    <div className="bg-[#F8F9FA] min-h-screen">
      <div className="pt-20 pb-10 px-6 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-light text-slate-900 tracking-tight">
          Case Study: Sustainable Living
          <span className="text-slate-400">— 2026</span>
        </h1>
        <p className="mt-4 text-xl text-slate-500 max-w-2xl">
          Create an shopping experience for eco-conscious consumers. The design
          emphasizes minimalism and organic shapes to reflect the brand's
          sustainable mission..
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 px-6 max-w-7xl mx-auto mb-24">
        <div className="overflow-hidden rounded-xl shadow-lg shadow-black/30">
          <Image
            src="/living/homepage.png"
            alt="Hero Homepage"
            width={800}
            height={500}
            className="  hover:scale-105 transform-gpu duration-700"
            priority
          />
        </div>
        <div className="overflow-hidden shadow-lg shadow-black/30 rounded-xl">
          <Image
            src="/living/list.png"
            alt="Chat list"
            width={800}
            height={500}
            className=" hover:scale-105 transform-gpu duration-700"
          />
        </div>
        <div className="overflow-hidden rounded-xl">
          <Image
            src="/living/single-view.png"
            alt="Single view"
            width={800}
            height={500}
            className=" hover:scale-105 transform-gpu duration-700"
          />
        </div>
        <div className="overflow-hidden rounded-xl">
          <Image
            src="/living/register.png"
            alt="Register"
            width={800}
            height={500}
            className=" hover:scale-105 transform-gpu duration-700"
          />
        </div>
      </div>
      {/* ---------------------------------Project overview---------------------- */}

      <div className="px-6 pb-32 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-slate-200 pt-12">
            <div className="lg:col-span-4">
              <h2 className="text-sm uppercase tracking-[0.2em] text-slate-400 font-semibold mb-8">
                Project Overview
              </h2>
              <p className="text-slate-600 leading-relaxed">
                The Sustainable Living project is a specialized e-commerce
                platform designed for the eco-conscious consumer. The goal was
                to bridge the gap between high-end aesthetics and environmental
                responsibility through a clean digital interface.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
              <div className="space-y-1">
                <p className="text-xs text-slate-400 uppercase font-medium">
                  Role
                </p>
                <p className="text-slate-800">UX/UI Designer</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-400 uppercase font-medium">
                  Duration
                </p>
                <p className="text-slate-800">2 Weeks</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-400 uppercase font-medium">
                  Tools
                </p>
                <p className="text-slate-800">Figma</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ---------------------------------Design Strategy---------------------- */}

      <div className="px-6 py-20 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Leva strana - Naslovi sekcija */}
            <div className="lg:col-span-4">
              <h2 className="text-2xl font-semibold text-slate-800 mb-12">
                Design Strategy
              </h2>
            </div>

            {/* Desna strana - Detaljan tekst */}
            <div className="lg:col-span-8 space-y-16">
              <section>
                <h3 className="text-sm uppercase tracking-widest text-orange-600 font-bold mb-4">
                  Visual Identity
                </h3>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Soft, fluid curves transitions replace rigid grids to mimic
                  natural forms.
                </p>
              </section>

              <section>
                <h3 className="text-sm uppercase tracking-widest text-orange-600 font-bold mb-4">
                  Earthy Palette
                </h3>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Use of forest greens, warm taupes, and botanical imagery to
                  build brand trust.
                </p>
              </section>
              <section>
                <h3 className="text-sm uppercase tracking-widest text-orange-600 font-bold mb-4">
                  Typography
                </h3>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Headings are Rounded Sans-Serif,uUsed for high-level messaging
                  like <strong>Sustainable Living</strong> and{" "}
                  <strong>Tableware</strong>. The rounded terminals evoke a eco
                  vibe.Body section is medium weight, applied to product
                  descriptions and UI labels to ensure maximum readability.
                </p>
              </section>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SustainableLiving;
