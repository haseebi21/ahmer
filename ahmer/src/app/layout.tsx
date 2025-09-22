// src/app/layout.tsx
import "./globals.css";
import React from "react";

export const metadata = {
  title: "Zarai Company",
  description: "Zarai Company - Modern Agriculture Solutions",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        {/* Navbar */}
        <header className="bg-green-700 text-white py-4 shadow-md">
          <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
            <h1 className="text-2xl font-bold">Zarai Company</h1>
            <nav className="space-x-6">
              <a href="/" className="hover:text-gray-200">Home</a>
              <a href="/about" className="hover:text-gray-200">About</a>
              <a href="/services" className="hover:text-gray-200">Services</a>
              <a href="/contact" className="hover:text-gray-200">Contact</a>
            </nav>
          </div>
        </header>

        {/* Page Content */}
        <main className="min-h-screen">{children}</main>

        {/* Footer */}
        <footer className="bg-green-800 text-white text-center py-4 mt-12">
          © 2025 Zarai Company. All Rights Reserved.
        </footer>
      </body>
    </html>
  );
};

export default RootLayout;