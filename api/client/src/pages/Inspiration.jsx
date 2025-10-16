// src/pages/Inspiration.jsx
import React from "react";

export default function Inspiration() {
  const destinations = [
    {
      name: "Karachi",
      image: "/karachi.jpg",
      description: "The city of lights with sea breeze and modern vibes.",
    },
    {
      name: "Lahore",
      image: "/lahore.jpg",
      description: "Where history, culture, and food meet beautifully.",
    },
    {
      name: "Islamabad",
      image: "/islamabad.jpg",
      description: "Calm, green, and scenic capital city.",
    },
    {
      name: "Hunza Valley",
      image: "/hunza.jpg",
      description: "Snowy peaks and breathtaking views of Gilgit Baltistan.",
    },
    {
      name: "Multan",
      image: "/multan.jpg",
      description: "The city of saints and historical charm.",
    },
    {
      name: "Gwadar",
      image: "/gwadar.jpg",
      description: "Golden beaches and coastal beauty of Balochistan.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-20 px-6 md:px-12">
      <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">
        Inspiration for Future Getaways
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {destinations.map((place) => (
          <div
            key={place.name}
            className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition-transform transform hover:-translate-y-2"
          >
            <img
              src={place.image}
              alt={place.name}
              className="h-56 w-full object-cover"
            />
            <div className="p-5">
              <h2 className="text-2xl font-semibold mb-2 text-gray-800">
                {place.name}
              </h2>
              <p className="text-gray-600">{place.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
