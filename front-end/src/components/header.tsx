"use client";

import React from "react";
import { Button } from "./ui/button";
import Image from "next/image";
//Page header component
//Faltam links
const Header: React.FC = () => {
  return (
    <header>
      <div className="flex flex-row ">
        <div>
          <Image src="assets/logo.svg" alt="RF" width={36} height={17} />
        </div>
        <div className="flex justify-center space-x-[81px] w-full">
          <Button
            variant={"smallLink"}
            size={"small"}
            onClick={() =>
              document.getElementById("mission")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Our Mission
          </Button>
          <Button
            variant={"smallLink"}
            size={"small"}
            onClick={() =>
              document.getElementById("partners")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Partners
          </Button>
          <Button
            variant={"smallLink"}
            size={"small"}
            onClick={() =>
              document.getElementById("donate")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Donate
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
