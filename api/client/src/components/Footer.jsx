import { FaFacebookF, FaInstagram, FaLinkedinIn, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Footer() {
  const cities = [
    { name: "Karachi", src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.242393295102!2d67.03478107463933!3d24.86146284610078!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33df5d97e98d3%3A0x69bcedaab022706!2sKarachi%2C%20Pakistan!5e0!3m2!1sen!2s!4v1717519482947!5m2!1sen!2s" },
    { name: "Lahore", src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3327.278529118924!2d74.35874281506187!3d31.52036998141185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391905b2b7a71d9f%3A0x17ad7edecf46b2c7!2sLahore%2C%20Pakistan!5e0!3m2!1sen!2s!4v1717519700000!5m2!1sen!2s" },
    { name: "Islamabad", src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3320.482729146674!2d73.04788231506663!3d33.68442298066273!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df9f6c7f5f8c7b%3A0x7e2b8b2c9f12bff0!2sIslamabad%2C%20Pakistan!5e0!3m2!1sen!2s!4v1717519800000!5m2!1sen!2s" },
    { name: "Faisalabad", src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.971877560932!2d73.07989331506688!3d31.45036568145066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39191e6eb826b111%3A0x4f5673e56120edc0!2sFaisalabad%2C%20Pakistan!5e0!3m2!1sen!2s!4v1717519900000!5m2!1sen!2s" },
  ];

  return (
    <footer className="bg-gradient-to-r from-sky-600 via-blue-700 to-indigo-800 text-white pt-10 pb-6 mt-16">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* ==== ABOUT SECTION ==== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-4">Noor<span className="text-blue-200">Estate</span></h2>
          <p className="text-blue-100 text-base leading-relaxed">
            NoorEstate helps you find your dream home and make smart property decisions. 
            We bring you verified listings, easy rent payments, and trusted agents — all in one place.
          </p>
          <div className="flex gap-4 mt-4 text-lg">
            <a href="#" className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all"><FaFacebookF /></a>
            <a href="#" className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all"><FaInstagram /></a>
            <a href="#" className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all"><FaLinkedinIn /></a>
          </div>
        </motion.div>

        {/* ==== QUICK LINKS ==== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-4">Quick Links</h2>
          <ul className="space-y-2 text-blue-100 text-base">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
            <li><Link to="/search" className="hover:text-white transition-colors">Properties</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </motion.div>

        {/* ==== MAP + CONTACT ==== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-4">Popular Cities</h2>
          <div className="grid grid-cols-2 gap-3">
            {cities.map((city, idx) => (
              <div key={idx} className="w-full h-36 rounded-lg overflow-hidden shadow-lg border border-white/10">
                <iframe
                  title={city.name}
                  src={city.src}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-blue-100 text-base mt-4">
            <p className="flex items-center gap-2"><FaPhoneAlt /> +92 300 1234567</p>
            <p className="flex items-center gap-2"><FaEnvelope /> info@noorestate.com</p>
          </div>
        </motion.div>
      </div>

      <div className="text-center mt-10 border-t border-white/10 pt-4 text-base text-blue-100">
        © {new Date().getFullYear()} NoorEstate. All rights reserved.
      </div>
    </footer>
  );
}
