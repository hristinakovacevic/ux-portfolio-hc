"use client";

import Image from "next/image";

const CupShop = () => {
  return (
    <div className="bg-[#F8F9FA] min-h-screen">
      {/* 1. Header - Minimalistički */}
      <div className="pt-20 pb-10 px-6 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-light text-slate-900 tracking-tight">
          Cup Shop <span className="text-slate-400">— 2026</span>
        </h1>
        <p className="mt-4 text-xl text-slate-500 max-w-2xl">
          An e-commerce experience designed for coffee enthusiasts, focusing on
          minimalism and seamless user flow.
        </p>
      </div>

      {/* 2. Hero Image Section - FULL WIDTH FEEL */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 px-6 max-w-7xl mx-auto mb-24">
        <div className="overflow-hidden rounded-xl">
          <Image
            src="/cupshopImages/desktop-homepage-cups.png"
            alt="Hero Homepage"
            width={1400}
            height={800}
            className="w-full h-auto  hover:scale-105 transform-gpu duration-700"
            priority
          />
        </div>
        <div className="overflow-hidden rounded-xl">
          <Image
            src="/cupshopImages/desktop-gallery-cups.png"
            alt="Product Gallery"
            width={1400}
            height={800}
            className="w-full h-auto  hover:scale-105 transform-gpu duration-700"
          />
        </div>
      </div>
      {/* ---------------------------------Project overview---------------------- */}
      <div className="px-6 pb-32 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-slate-200 pt-12">
          <div className="lg:col-span-4">
            <h2 className="text-sm uppercase tracking-[0.2em] text-slate-400 font-semibold mb-8">
              Project Overview
            </h2>
            <p className="text-slate-600 leading-relaxed">
              The goal was to create a digital space that feels as warm and
              inviting as a local coffee shop, while maintaining the efficiency
              of a modern e-commerce platform.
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
      </div>
      {/* ---------------------------------Design Strategy---------------------- */}

      <div className="px-6 py-20 max-w-7xl mx-auto">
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
                The focus is on darker, warm wood tones and ambient lighting to
                create a sense of comfort.
              </p>
            </section>

            <section>
              <h3 className="text-sm uppercase tracking-widest text-orange-600 font-bold mb-4">
                Glassmorphism
              </h3>
              <p className="text-slate-600 text-lg leading-relaxed">
                Integrating glassmorphic elements allows the background to show
                through, adding a sense of depth while maintaining clear
                legibility for the product cards.
              </p>
            </section>
            <section>
              <h3 className="text-sm uppercase tracking-widest text-orange-600 font-bold mb-4">
                Typography
              </h3>
              <p className="text-slate-600 text-lg leading-relaxed">
                A clean, modern sans-serif font was chosen to create a strong
                contrast with the rich, detailed background.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CupShop;
