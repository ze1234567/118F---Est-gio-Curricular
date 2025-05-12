import React from "react";
import { Button } from "./ui/button";

const Slogan: React.FC = () => {
  return (
    <section className="w-full bg-white py-16">
      <div className="container mx-auto text-center">
        {/* Main Title */}
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Join the <span className="text-yellow-500">Gold</span> Standard of
          Giving
        </h1>
        {/* Subtitle */}
        <p className="text-sm text-gray-600 mb-8">
          Making a difference, one generous heart at a time. CSGold brings
          luxury and compassion together for a brighter tomorrow.
        </p>
        {/* Buttons */}
        <div className="flex justify-center space-x-4 mb-12">
          <button className="px-6 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition">
            Donate Now
          </button>
          <Button variant={"secondary"} size={"lg"}>
            Learn More
          </Button>
        </div>
        {/* Statistics Section */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Empowering Communities Through
        </h2>
        {/* Description */}
        <p className="text-sm text-gray-600 mb-8">
          Our mission is to transform lives by connecting the spirit of giving
          with meaningful action.
        </p>
        {/* Statistics */}
        <div className="flex justify-center space-x-16">
          {/* Statistic 1 */}
          <div className="text-center">
            <p className="text-3xl font-bold text-yellow-500">$5m+</p>
            <p className="text-sm text-gray-600">
              In donations raised globally.
            </p>
          </div>
          {/* Statistic 2 */}
          <div className="text-center">
            <p className="text-3xl font-bold text-yellow-500">10,000+</p>
            <p className="text-sm text-gray-600">
              Individuals positively impacted.
            </p>
          </div>
          {/* Statistic 3 */}
          <div className="text-center">
            <p className="text-3xl font-bold text-yellow-500">200+</p>
            <p className="text-sm text-gray-600">Successful charity events.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Slogan;
