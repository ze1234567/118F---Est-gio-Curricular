import React from "react";
import { Button } from "./ui/button";
import "../styles/colors.css";

//Page header component
//Faltam links
const Header: React.FC = () => {
  return (
    <header className="w-full bg-white">
      <nav className="container mx-auto flex justify-center items-center py-6">
        <div className="flex gap-4 items-center h-4">
          <Button variant={"link"} /*onClick={"Scroll down"}*/ >{/*Mudar a hard coded color para a variavel definida em colors.css*/}
            Our Mission
          </Button>
          <button className="text-xs textColor hover:underline ">
            Partners
          </button>
          <button className="text-xs textColor hover:underline">Donate</button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
