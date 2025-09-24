import React from "react";
import navImg from "../../assets/logo.png"
import dollarImg from "../../assets/dollar-1.png"

const Navbar = ({availableBalance}) => {
  return (
    <div className="navbar  max-w-[1200px] mx-auto">
      <div className="flex-1">
        <a className="text-xl">
          <img className="w-[60px] h-[60px]" src={navImg} alt="" />
        </a>
      </div>
      <div className="flex gap-9 items-center">
        <a href="" className="hidden md:block">Home</a>
        <a href="" className="hidden md:block">Fixture</a>
        <a href="" className="hidden md:block">Teams</a>
        <a href="" className="hidden md:block">Schedules</a>
      <div className="flex items-center gap-1 justify-center border-1 border-gray-300 py-1 px-3 rounded-lg">
        <span className="font-bold">{availableBalance}</span>
        <span className="font-bold ">USD </span>
        <img src={dollarImg} alt="" />
      </div>
      </div>
    </div>
  );
};

export default Navbar;
