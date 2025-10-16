import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="min-h-screen pt-24 md:pt-28 bg-white">
      {/* About Section */}
      <motion.div
        className="max-w-5xl mx-auto px-6 md:px-12 py-16 bg-white/70 backdrop-blur-md border border-white/40 rounded-3xl shadow-xl"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1
          className="text-4xl md:text-5xl font-extrabold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-blue-700 drop-shadow-md"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          About Noor Estate
        </motion.h1>

        <motion.p
          className="mb-6 text-gray-700 text-lg leading-relaxed text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          At <strong>Noor Estate</strong>, we don’t just find properties — we
          create connections between people and their dream homes. Whether you’re
          buying, selling, or renting, we’re here to make your journey smooth,
          transparent, and rewarding.
        </motion.p>

        <motion.div
          className="space-y-6 text-slate-700 text-base md:text-lg leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <p>
            Noor Estate is a leading real estate agency that specializes in
            helping clients buy, sell, and rent properties in the most desirable
            neighborhoods. Our team of expert agents brings years of experience
            and a passion for excellence to every deal we close.
          </p>

          <p>
            Our mission is simple — to guide you through every step of the real
            estate process with integrity, expertise, and personalized attention.
            We believe that finding or selling a home should be a joyful and
            empowering experience, not a stressful one.
          </p>

          <p>
            With an in-depth understanding of the market and a commitment to
            innovation, Noor Estate ensures that you get the best possible value
            for your investment. Your trust is our foundation, and your success
            is our priority.
          </p>
        </motion.div>

        {/* Divider */}
        <div className="my-10 border-t border-slate-300/50"></div>

        {/* Vision & Values */}
        <motion.div
          className="grid md:grid-cols-2 gap-10 mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-white/60 backdrop-blur-md p-6 rounded-2xl shadow-md hover:shadow-xl transition-all">
            <h2 className="text-2xl font-semibold text-teal-700 mb-3">
              Our Vision
            </h2>
            <p className="text-slate-700">
              To redefine the real estate experience by blending technology,
              transparency, and trust — helping every client find a place they
              truly belong.
            </p>
          </div>

          <div className="bg-white/60 backdrop-blur-md p-6 rounded-2xl shadow-md hover:shadow-xl transition-all">
            <h2 className="text-2xl font-semibold text-blue-700 mb-3">
              Our Values
            </h2>
            <p className="text-slate-700">
              Integrity, innovation, and client satisfaction drive everything we
              do. Every deal we make reflects our dedication to quality and care.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
