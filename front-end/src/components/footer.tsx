import React from "react";
import { Button } from "./ui/button";

const Footer: React.FC = () => {
  return (
    <footer className="w-full">
      {/* Upper Section with Gradient Background */}
        <div className="container mx-auto text-center">
          <p className="text-lg text-gray-600 mb-6">
            Give with <span className="text-yellow-500 font-bold">Gold</span>,
            Impact with Purpose
          </p>
          <p className="text-sm text-gray-500 mb-8">
            Every donation—no matter how big or small—makes a difference. Join
            us in turning wealth into hope and kindness. Click below to be part
            of something golden.
          </p>
          <Button className="px-6 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition">
            Make a donation
          </Button>
        </div>



      {/* Last 3 buttons*/}
      <div className="container mx-auto flex justify-center space-x-19  mt-13">
        <Button variant="smallLink">Articles</Button>
        <Button variant="smallLink">Twitter</Button>
        <Button variant="smallLink">Donate Now</Button>
      </div>
    </footer>
  );
};

export default Footer;
