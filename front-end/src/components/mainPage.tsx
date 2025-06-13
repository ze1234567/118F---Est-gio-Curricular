import React from "react";
import { Button } from "./ui/button";
import Image from "next/image";
import { Text } from "./ui/text";

const MainPage: React.FC = () => {
  return (
    <div className="pt-52 flex flex-col items-center ">
      <div id="donate" className="flex space-x-4 justify-center mb-[18px]">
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
          Empowering Communities Through
        </Text>
        <Text font={"aenik"} color="lightGrey" size={"h2"}>
          Generosity
        </Text>
      </div>

      <div className="mt-[10px]">
        <Text font={"aenik"} size={"t1"} color="grey">
          Our mission is to transform lives by connecting the spirit of giving
          with meaningful action.
        </Text>
      </div>

      <div style={{ height: "150px", width: "904px" }}>
        <div
          className="flex justify-center items-center space-x-[140px]"
          style={{ height: "150px" }}
        >
          <div className="text-center">
            <div className="flex justify-center items-center">
              <Text font={"beVietnam"} size={"numbers"} color="goldGradient">
                $5m+
              </Text>
            </div>
            <Text font={"aenik"} size={"t2"} color="grey">
              In donations raised globally.
            </Text>
          </div>

          <div className="text-center">
            <div className="flex justify-center items-center">
              <Text font={"beVietnam"} size={"numbers"} color="goldGradient">
                10,000+
              </Text>
            </div>
            <Text font={"aenik"} size={"t2"} color="grey">
              Individuals positively impacted.
            </Text>
          </div>

          <div className="text-center">
            <div className="flex justify-center items-center">
              <Text font={"beVietnam"} size={"numbers"} color="goldGradient">
                200+
              </Text>
            </div>
            <Text font={"aenik"} size={"t2"} color="grey">
              Successful charity events.
            </Text>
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
      <div className="self-start mt-[293.33px] w-[457.26px] h-[245px]">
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
