import React from "react";

const Info: React.FC = () => {
  return (
    <header className="w-full bg-white">
      <div className="container mx-auto text-center py-6">
        <div className="w-[287px] h-[25px] mx-auto">
          <h1 className="font-bold text-gray-800">
            Our Circle of Partners
          </h1>
        </div>
        <p className="text-xs text-gray-800 mb-4">
          We’re proud to work with some of the most trusted names in
          philanthropy and business.
        </p>
      </div>
    </header>
  );
};

export default Info;
