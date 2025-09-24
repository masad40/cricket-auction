import React from "react";
import backgroundImage from "../../assets/banner-main.png"
import bg from "../../assets/bg-shadow.png";

const Hero = () => {
  return (
    <div>
      <div
        className="hero mt-10 shadow-xl  rounded-2xl mb-10 h-[500px] max-w-[1200px] mx-auto "
        style={{
          backgroundImage:
            `url(${bg})`,
        }}
      >
       
        <div className="hero-content  text-center">
          <div className="max-w-md flex flex-col justify-around items-center">
            <img src={backgroundImage} alt="" />
            <h1 className="mb-5 text-xl font-bold">Assemble Your Ultimate Dream 11 Cricket Team</h1>
            <p className="mb-5">
              Beyond Boundaries Beyond Limits
            </p>
            <button className="btn bg-gradient-to-r from-pink-500 to-yellow-500 text-white">Claim Free Credit</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
