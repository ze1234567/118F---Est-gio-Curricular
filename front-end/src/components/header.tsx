import React from "react";
import { Button } from "./ui/button";
import Image from "next/image";
//Page header component
//Faltam links
const Header: React.FC = () => {
  return (
    <header className="w-full bg-white">
      <div className="justify-center flex items-center space-x-20 h-4">
        <Image src="assets/logo.svg" alt="RF" width={36} height={17} />
        <Button
          variant={"smallLink"}
          size={"small"} /*onClick={"Scroll down"}*/
        >
          Our Mission
        </Button>
        <Button
          variant={"smallLink"}
          size={"small"} /*onClick={"Scroll down"}*/
        >
          Partners
        </Button>
        <Button variant={"smallLink"} size={"small"}>
          Donate
        </Button>
      </div>
    </header>
  );
};

export default Header;
