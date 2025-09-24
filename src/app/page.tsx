"use client";
import React from "react";

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center p-6">
      <h1 className="text-5xl font-extrabold text-gray-800 mb-6">Welcome to Our Website</h1>
      <p className="text-gray-600 mb-8 max-w-2xl">
      Paris is the capital city of France, known worldwide as the “City of Light” for its culture, art, and history. Famous landmarks like the Eiffel Tower, Louvre Museum, Notre-Dame Cathedral, and the Champs-Élysées make it a top tourist destination. Paris is celebrated for its fashion, cuisine, and vibrant café culture, blending historical charm with modern sophistication, and serving as a global center for art, education, and innovation.

      </p>
      <img
        src="/p.jpg"
        alt="Hero Image"
        className="w-[650px] h-[400px] object-cover rounded-xl shadow-2xl"
      />
    </div>
  );
};

export default Home;
