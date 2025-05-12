import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="w-full">
      {/* Upper Section with Gradient Background */}
      <div className="bg-gradient-to-t from-yellow-100 to-white py-16">
        <div className="container mx-auto text-center">
          <p className="text-lg text-gray-600 mb-6">
            Give with <span className="text-yellow-500 font-bold">Gold</span>, Impact with Purpose
          </p>
          <p className="text-sm text-gray-500 mb-8">
            Every donation—no matter how big or small—makes a difference. Join us in turning wealth into hope and kindness. Click below to be part of something golden.
          </p>
          <button className="px-6 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition">
            Make a donation
          </button>
        </div>
      </div>

      {/* Lower Section with White Background */}
      <div className="bg-white py-8">
        <div className="container mx-auto flex justify-center space-x-8 text-sm text-gray-600">
          <a href="#articles" className="hover:text-yellow-500 transition">
            Articles
          </a>
          <a href="#twitter" className="hover:text-yellow-500 transition">
            Twitter
          </a>
          <a href="#donate" className="hover:text-yellow-500 transition">
            Donate Now
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
