"use client";

import Image from "next/image";
import { motion } from "motion/react";

const Minimalist = () => {
  return (
    <div className="bg-[#F8F9FA] min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="pt-20 pb-10 px-6 max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-light text-slate-900 tracking-tight">
            Minimalist <span className="text-slate-400">— 2026</span>
          </h1>
          <p className="mt-4 text-xl text-slate-500 max-w-2xl">
            Lightweight chat app dedicated for users that use messaging primary
            functionality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 px-6 max-w-7xl mx-auto mb-24">
          <div className="overflow-hidden rounded-xl">
            <Image
              src="/minimalist/minimalist-home.png"
              alt="Hero Homepage"
              width={200}
              height={500}
              className="  hover:scale-105 transform-gpu duration-700"
              priority
            />
          </div>
          <div className="overflow-hidden rounded-xl">
            <Image
              src="/minimalist/chat-list.png"
              alt="Chat list"
              width={200}
              height={500}
              className=" hover:scale-105 transform-gpu duration-700"
            />
          </div>
          <div className="overflow-hidden rounded-xl">
            <Image
              src="/minimalist/single-chat.png"
              alt="Single chat"
              width={200}
              height={500}
              className=" hover:scale-105 transform-gpu duration-700"
            />
          </div>
          <div className="overflow-hidden rounded-xl">
            <Image
              src="/minimalist/register.png"
              alt="Register"
              width={200}
              height={500}
              className=" hover:scale-105 transform-gpu duration-700"
            />
          </div>
          <div className="overflow-hidden rounded-xl">
            <Image
              src="/minimalist/login.png"
              alt="Log in"
              width={200}
              height={500}
              className=" hover:scale-105 transform-gpu duration-700"
            />
          </div>
        </div>
      </motion.div>
      {/* ---------------------------------Project overview---------------------- */}
      <div className="px-6 pb-32 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-slate-200 pt-12">
          <div className="lg:col-span-4">
            <h2 className="text-sm uppercase tracking-[0.2em] text-slate-400 font-semibold mb-8">
              Project Overview
            </h2>
            <p className="text-slate-600 leading-relaxed">
              The Minimalist Chat App is a communication platform designed
              prioritize lightning-fast performance, low memory overhead, and a
              focused UI that reduces cognitive load for the user.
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
                Three weeks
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
      {/* ------------------Chalenge---------------------------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 px-6 py-20 max-w-7xl mx-auto">
        {/* Leva strana - Naslovi sekcija */}
        <div className="lg:col-span-4">
          <h2 className="text-2xl font-semibold text-slate-800 mb-12">
            The Chalenge
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            Modern messaging apps have become increasingly heavy, consuming
            significant battery life and storage while overwhelming users with
            stickers, stories, and complex integrations. The goal was to build
            an interface that feels weightless while maintaining essential
            functionality.
          </p>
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
                Color Palette
              </h3>
              <p className="text-slate-600 text-lg leading-relaxed">
                A warm, mustard yellow paired with a calming teal accent. This
                creates a high-contrast yet approachable aesthetic that stands
                out from the standard blue/green messenger tropes.
              </p>
            </section>

            <section>
              <h3 className="text-sm uppercase tracking-widest text-orange-600 font-bold mb-4">
                Positive Friction
              </h3>
              <p className="text-slate-600 text-lg leading-relaxed">
                The <strong>Log In</strong> and <strong>Register</strong>{" "}
                screens use clear field labeling and prominent primary buttons
                to guide users through the onboarding process without
                distractions.
              </p>
            </section>
            <section>
              <h3 className="text-sm uppercase tracking-widest text-orange-600 font-bold mb-4">
                Typography
              </h3>
              <p className="text-slate-600 text-lg leading-relaxed">
                Large typography on splash screens ensures immediate brand
                recognition, while the messaging interface uses clean, rounded
                containers to distinguish between user roles.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Minimalist;
