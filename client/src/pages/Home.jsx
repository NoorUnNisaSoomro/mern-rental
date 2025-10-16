import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import SwiperCore from "swiper";
import { motion } from "framer-motion";
import "swiper/css/bundle";
import ListingItem from "../components/ListingItem";

SwiperCore.use([Navigation, Autoplay]);

export default function Home() {
  const [offerListings, setOfferListings] = useState([]);
  const [saleListings, setSaleListings] = useState([]);
  const [rentListings, setRentListings] = useState([]);

  useEffect(() => {
    const fetchOfferListings = async () => {
      try {
        const res = await fetch("/api/listing/get?offer=true&limit=4");
        const data = await res.json();
        setOfferListings(data);
        fetchRentListings();
      } catch (error) {
        console.log(error);
      }
    };
    const fetchRentListings = async () => {
      try {
        const res = await fetch("/api/listing/get?type=rent&limit=4");
        const data = await res.json();
        setRentListings(data);
        fetchSaleListings();
      } catch (error) {
        console.log(error);
      }
    };
    const fetchSaleListings = async () => {
      try {
        const res = await fetch("/api/listing/get?type=sale&limit=4");
        const data = await res.json();
        setSaleListings(data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchOfferListings();
  }, []);

  return (
    <div className="min-h-screen flex flex-col justify-start pt-24 md:pt-28 pb-16 relative overflow-hidden bg-white">
      {/* ===== HERO SECTION ===== */}
      <motion.div
        className="flex flex-col gap-6 p-10 lg:p-24 px-5 max-w-6xl mx-auto text-center lg:text-left"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-gray-800 font-extrabold text-4xl sm:text-5xl lg:text-6xl drop-shadow-lg">
          Find your next{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-blue-600">
            dream home
          </span>
          <br /> with ease.
        </h1>

        <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto lg:mx-0 leading-relaxed">
          Discover luxury living with <strong>Noor Estate</strong> — offering
          premium properties tailored to your lifestyle. Rent, buy, or explore
          exclusive offers near you.
        </p>

        <motion.div whileHover={{ scale: 1.1 }}>
          <Link
            to="/search"
            className="inline-block bg-gradient-to-r from-teal-600 to-blue-700 text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300"
          >
            Explore Properties →
          </Link>
        </motion.div>
      </motion.div>

      {/* ===== SWIPER SECTION ===== */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 1 }}
        className="rounded-3xl overflow-hidden shadow-2xl max-w-6xl mx-auto"
      >
        <Swiper navigation autoplay={{ delay: 3000 }} loop className="rounded-3xl">
          {offerListings &&
            offerListings.length > 0 &&
            offerListings.map((listing) => (
              <SwiperSlide key={listing._id}>
                <div
                  className="h-[450px] bg-center bg-cover transform hover:scale-105 transition-transform duration-700"
                  style={{ backgroundImage: `url(${listing.imageUrls[0]})` }}
                >
                  <div className="h-full w-full bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                    <h3 className="text-white text-2xl font-semibold drop-shadow-lg">
                      {listing.name}
                    </h3>
                  </div>
                </div>
              </SwiperSlide>
            ))}
        </Swiper>
      </motion.div>

      {/* ===== LISTING SECTIONS ===== */}
      <div className="max-w-6xl mx-auto p-6 flex flex-col gap-14 my-16">
        {[
          { title: "Recent Offers", listings: offerListings, link: "/search?offer=true" },
          { title: "Recent Rentals", listings: rentListings, link: "/search?type=rent" },
          { title: "Homes for Sale", listings: saleListings, link: "/search?type=sale" },
        ].map(
          (section, i) =>
            section.listings &&
            section.listings.length > 0 && (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-2xl font-bold text-slate-700">{section.title}</h2>
                  <Link
                    className="text-sm font-semibold text-teal-600 hover:text-blue-700 transition-all"
                    to={section.link}
                  >
                    Show more →
                  </Link>
                </div>

                <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
                  {section.listings.map((listing) => (
                    <motion.div
                      key={listing._id}
                      whileHover={{ y: -8, scale: 1.03 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <ListingItem listing={listing} />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )
        )}
      </div>

      {/* ===== INSPIRATION SECTION ===== */}
      <motion.section
        className="py-16 mt-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-extrabold text-slate-800 mb-8">
            Inspiration for future getaways
          </h2>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            Explore the most loved destinations and plan your next dream escape — whether for a
            weekend adventure or a peaceful retreat.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {[
              { title: "Beachfront Villas", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
              { title: "Mountain Cabins", img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470" },
              { title: "City Apartments", img: "https://images.unsplash.com/photo-1494526585095-c41746248156" },
              { title: "Countryside Retreats", img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511" },
              { title: "Desert Escapes", img: "https://images.unsplash.com/photo-1549887534-4a8b1e1a0a1c" },
              { title: "Lakeside Cabins", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb" },
              { title: "Tropical Islands", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
              { title: "Historic Towns", img: "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba" },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl group cursor-pointer"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-56 object-cover transform group-hover:scale-110 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                  <h3 className="text-white text-lg font-semibold drop-shadow-md">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-10">
            <Link
              to="/inspiration"
              className="inline-block bg-gradient-to-r from-teal-600 to-blue-700 text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              Explore More Destinations →
            </Link>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
