import React from "react";
import { Button } from "./ui/button";
import Image from "next/image";
import { Text } from "./ui/text";

const Footer: React.FC = () => {
  return (
    <footer className="w-full flex flex-col items-center mt-[120px]">
      <div className="mt-[53px]">
        <Image src="assets/lineLogoLine.svg" alt="RF" width={549} height={12} />
      </div>
      <div className="w-full flex flex-col items-center mt-[80px] text-center bg-gradient-to-b from-white to-[#FFF6E0] rounded-3xl p-4">
        <div className="flex items-center justify-center space-x-4">
          <Text font="aenik" size="h1" color="black">
            Give with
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
          <Text font="aenik" size="h1" color="black">
            , Impact with Purpose
          </Text>
        </div>
        <div className="flex flex-col items-center mt-[18px]">
          <Text font={"aenik"} size={"t1"} color="grey">
            Every donation—no matter how big or small—makes a difference. Join
            us in turning wealth into hope
          </Text>
          <Text font={"aenik"} size={"t1"} color="grey">
            and kindness. Click below to be part of something golden.
          </Text>
        </div>
        <div className="mt-[37px] mb-[136px]">
          <Button
            variant="makeADonation"
            size="large"
            style={{
              background: `
                repeating-linear-gradient(
                  -70deg,
                  #F9C544,
                  #F9C544 1px,
                  transparent 2px,
                  transparent 8px
                ),
                #F5BE39
                `,
              border: "1px solid #F9C544",
              boxShadow: `
                0 2px 0 #E4A50C,
                inset 0 14px 19.5px rgba(251, 228, 173, 0.54)
                `,
              borderRadius: "3px",
              color: "white",
            }}
          >
            <Text font={"aenik"} size={"buttons"} color="white">
              Make a Donation
            </Text>
          </Button>
        </div>
      </div>
      <div className="flex justify-center space-x-8 mt-8">
        <Button variant="smallLink">Articles</Button>
        <Button variant="smallLink">Twitter</Button>
        <Button variant="smallLink">Donate Now</Button>
      </div>
    </footer>
  );
};

export default Footer;
