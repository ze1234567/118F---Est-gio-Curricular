import React from "react";
import { Button } from "./ui/button";
import Image from "next/image";
import { Text } from "./ui/text";

const MainPage: React.FC = () => {
  return (
    <div className="pt-52 flex flex-col items-center ">
      <div id="donate" className="flex space-x-4 justify-center mb-[18px]">
        <Text font={"aenik"} size={"h1"} color={"black"}>
          Join the{" "}
          <span className="bg-gradient-to-b from-[#C2860A] via-[#F8D07C] to-[#C2860A] bg-clip-text text-transparent">
            Gold
          </span>{" "}
          Standard of Giving
        </Text>
      </div>

      <div className="mb-[37px]">
        <Text font={"aenik"} size={"t1"} color="grey">
          Making a difference, one generous heart at a time. CSGold brings
          luxury and compassion together for a brighter tomorrow.
        </Text>
      </div>
      <div>
        <div className="flex space-x-[9.5px]">
          <Button
            variant="donateNow"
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
            <Image
              src="assets/icon.svg"
              alt="RF"
              width={12}
              height={12}
            ></Image>
            <Text font={"aenik"} size={"buttons"} color="white">
              Donate Now
            </Text>
          </Button>

          <Button variant={"white"} size={"large2"}>
            <Text font={"aenik"} size={"buttons"} color="black">
              Learn More
            </Text>
          </Button>
        </div>
      </div>

      <div id="mission" className="flex justify-center mt-[109.45px]">
        <Image
          src="/assets/ourMission.svg"
          alt="RF"
          width={99}
          height={29}
        ></Image>
      </div>

      <div className="flex space-x-2 items-center mt-[22px]">
        <Text font={"aenik"} color="black" size={"h2"}>
          Empowering Communities Through{" "}
          <span className="text-[#CCCCCC]">Generosity</span>
        </Text>
      </div>

      <div className="mt-[10px]">
        <Text font={"aenik"} size={"t1"} color="grey">
          Our mission is to transform lives by connecting the spirit of giving
          with meaningful action.
        </Text>
      </div>

      <div className="mt-12 w-full max-w-[904px] mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-center items-center md:space-x-8 lg:space-x-[140px] space-y-8 md:space-y-0">
          <div className="text-center w-full md:w-auto">
            <div className="flex justify-center items-center">
              <Text font={"beVietnam"} size={"numbers"} color="goldGradient">
                $5m+
              </Text>
            </div>
            <div className="flex justify-center">
              <Text font={"aenik"} size={"t2"} color="grey">
                In donations raised globally.
              </Text>
            </div>
          </div>

          <div className="text-center w-full md:w-auto">
            <div className="flex justify-center items-center">
              <Text font={"beVietnam"} size={"numbers"} color="goldGradient">
                10,000+
              </Text>
            </div>
            <div className="flex justify-center">
              <Text font={"aenik"} size={"t2"} color="grey">
                Individuals positively impacted.
              </Text>
            </div>
          </div>

          <div className="text-center w-full md:w-auto">
            <div className="flex justify-center items-center">
              <Text font={"beVietnam"} size={"numbers"} color="goldGradient">
                200+
              </Text>
            </div>
            <div className="flex justify-center">
              <Text font={"aenik"} size={"t2"} color="grey">
                Successful charity events.
              </Text>
            </div>
          </div>
        </div>
      </div>
      <div className=" mt-36 text-center">
        <div id="partners" className="flex justify-center items-center">
          <Image
            src="assets/lineLogoLine.svg"
            alt="RF"
            width={549}
            height={12}
          ></Image>
        </div>
        <div className="flex space-x-2 justify-center items-center mt-9">
          <Text font={"aenik"} size={"h2"} color="black">
            Our
          </Text>
          <Text font={"aenik"} size={"h2"} color="gold">
            Golden
          </Text>
          <Text font={"aenik"} size={"h2"} color="black">
            Circle of Partners
          </Text>
        </div>
        <div className="flex justify-center mt-[10px]">
          <Text font={"aenik"} size={"t2"} color="grey">
            We’re proud to work with some of the most trusted names in
            philanthropy and business.
          </Text>
        </div>
        <div className="flex justify-center space-x-[29px] mt-[27px]">
          <Image
            src="assets/coralVita.svg"
            alt="RF"
            width={48.43}
            height={25.04}
          ></Image>
          <Image
            src="assets/gambleAware.svg"
            alt="RF"
            width={147.24}
            height={19.33}
          ></Image>
          <Image
            src="assets/worldFoodProgramme.svg"
            alt="RF"
            width={67.8}
            height={26.13}
          ></Image>
          <Image
            src="assets/theNobelPrize.svg"
            alt="RF"
            width={31.8}
            height={25.04}
          ></Image>
        </div>
      </div>
      <div className="self-start mt-72 max-w-[450px]">
        <div>
          <Text
            font={"aenik"}
            size={"numbers"}
            color="black"
            className="leading-tight"
          >
            How Your <span className="text-[#F5BE39]">Generosity</span> is
            Changing Lives
          </Text>
        </div>
        <div className="mt-[10px]">
          <Text font={"aenik"} size={"t2"} color="grey">
            We’re proud to work with some of the most trusted names in
            philanthropy and business.
          </Text>
        </div>
      </div>
    </div>
  );
};

export default MainPage;
