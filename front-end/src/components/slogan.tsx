import React from "react";
import { Button } from "./ui/button";
import Image from "next/image";
import { Text } from "./ui/text";

const Slogan: React.FC = () => {
  return (
    <div>
      <div className="pt-52 flex flex-col items-center ">
        <div className="flex space-x-4 justify-center mb-[18px]">
          <Text font={"aenik"} size={"h1"} color={"black"}>
            Join the
          </Text>
          <Image
            src="/assets/gold.svg"
            alt="RF"
            width={1}
            height={1}
            style={{
              transform: "translateY(4px)",
              width: "auto",
              height: "auto",
            }}
          />
          <Text font={"aenik"} size={"h1"} color={"black"}>
            Standard of Giving
          </Text>
        </div>

        <div className="mb-[37px]">
          <Text font={"aenik"} size={"t1"} color="grey">
            Making a difference, one generous heart at a time. CSGold brings
            luxury and compassion together for a brighter tomorrow.
          </Text>
        </div>
        <div className="flex space-x-3 mb-[110px]">
          <Button
            variant="donateNow"
            size="large"
            color="white"
            style={{
              background: `
      repeating-linear-gradient(
        45deg,
        rgba(255, 255, 255, 0.06),
        rgba(255, 255, 255, 0.06) 8px,
        transparent 8px,
        transparent 16px
      ),
      linear-gradient(135deg, #FBE4AC, #F5BE39)
    `,
              borderImage: "linear-gradient(#FBE4AC, #F5BE39) 1",
              boxShadow: `
      0 2px 0 #E4A50C,
      inset 0 14px 19.5px rgba(251, 228, 173, 0.54)
    `,
            }}
          >
            <Image
              src="assets/icon.svg"
              alt="RF"
              width={12}
              height={12}
              className="ml-[10px]"
            ></Image>
            Donate Now
          </Button>
          <Button variant={"white"} size={"large2"} color="">
            Learn More
          </Button>
        </div>

        <div className="flex justify-center">
          <div className="px-6 py-2 rounded-full bg-gradient-to-r from-gray-200 to-gray-300 shadow-md">
            <Text
              font={"aenik"}
              size={"t1"}
              color={"black"}
              className="text-gray-700"
            >
              Our Mission
            </Text>
          </div>
        </div>

        <div className="flex space-x-2 items-center mt-[22px]">
          <Text font={"aenik"} color="black" size={"h2"}>
            Empowering Communities Through
          </Text>
          <Text font={"aenik"} color="grey" size={"h2"}>
            Generosity
          </Text>
        </div>

        <div className="mt-[10px]">
          <Text>
            Our mission is to transform lives by connecting the spirit of giving
            with meaningful action.
          </Text>
        </div>

        <div
          className="flex justify-center items-center space-x-[70px]"
          style={{ height: "150px" }}
        >
          <div className="text-center">
            <p className="text-3xl font-bold text-yellow-500">$5m+</p>
            <p className="text-sm text-gray-600">
              In donations raised globally.
            </p>
          </div>

          <div className="text-center">
            <p className="text-3xl font-bold text-yellow-500">10,000+</p>
            <p className="text-sm text-gray-600">
              Individuals positively impacted.
            </p>
          </div>

          <div className="text-center">
            <p className="text-3xl font-bold text-yellow-500">200+</p>
            <p className="text-sm text-gray-600">Successful charity events.</p>
          </div>
        </div>
      </div>
      <div className="container mx-auto text-center py-6">
        <div className="w-[287px] h-[25px] mx-auto">
          <h1 className="font-bold text-gray-800">Our Circle of Partners</h1>
        </div>
        <p className="text-xs text-gray-800 mb-4">
          We’re proud to work with some of the most trusted names in
          philanthropy and business.
        </p>
      </div>
    </div>
  );
};

export default Slogan;
