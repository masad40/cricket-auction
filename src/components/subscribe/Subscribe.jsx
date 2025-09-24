import React from "react";
import bg from "../../assets/bg-shadow.png";

const Subscribe = () => {
  return (
    <div className="max-w-[1200px] mx-auto mt-10 border-2 p-5 border-gray-400 rounded-xl sticky">
      <div
        className="flex flex-col items-center justify-center bg-cover bg-center h-[330px] rounded-xl "
        style={{ backgroundImage:` url(${bg})` }}
      >
        <h2 className="font-bold text-[32px]">Subscribe to our Newsletter</h2>
        <p className="font-medium text-[20px]">
          Get the latest updates and news right in your inbox!
        </p>
        <div className="join mt-4">
          <div>
            <label className="input validator join-item">
              <svg
                className="h-[1em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </g>
              </svg>
              <input type="email" placeholder="mail@site.com" required />
            </label>
            <div className="validator-hint hidden">Enter valid email address</div>
          </div>
          <button className="btn bg-gradient-to-r from-pink-500 to-yellow-500 text-white">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default Subscribe;