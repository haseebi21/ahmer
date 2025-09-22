// src/app/page.tsx

"use client";
import React from "react";

const Home = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6 py-12">
      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-bold text-green-700 mb-6 text-center">
        Zarai Company
      </h1>

      {/* Intro */}
      <p className="text-lg text-gray-700 max-w-3xl text-center mb-10">
        Zarai Company ek modern agriculture-based organization hai jo kisanon
        ko latest technology, high-quality seeds, fertilizers aur farming
        solutions provide karti hai. Hamara mission hai agriculture ko
        sustainable aur profitable banana.
      </p>

      {/* Sections */}
      <div className="grid md:grid-cols-3 gap-6 w-full max-w-6xl">
        <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-xl transition">
          <h2 className="text-xl font-semibold text-green-600 mb-2">
            Quality Seeds
          </h2>
          <p className="text-gray-600">
            High-yield aur disease-resistant seeds jo farming productivity
            improve karte hain.
          </p>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-xl transition">
          <h2 className="text-xl font-semibold text-green-600 mb-2">
            Fertilizers & Products
          </h2>
          <p className="text-gray-600">
            Zarai Company premium fertilizers aur organic products provide karti
            hai jo soil health ko improve karte hain.
          </p>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-xl transition">
          <h2 className="text-xl font-semibold text-green-600 mb-2">
            Technology Support
          </h2>
          <p className="text-gray-600">
            Smart farming tools aur mobile guidance systems jo kisanon ko har
            step par help karte hain.
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 text-gray-500 text-sm text-center">
        © 2025 Zarai Company. All rights reserved.
      </footer>
    </main>
  );
};

export default Home;