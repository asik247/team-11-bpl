import React from "react";
import navImg from "../../assets/logo.png";
import coinImg from "../../assets/coin.png";

const Navbare = () => {
  return (
    <div>
      {/* Nave code  */}
      <div className="navbar max-w-[950px] mx-auto">
        <div className="flex-1">
          {/* <a className="btn btn-ghost text-xl">daisyUI</a> */}
          <img className="w-[50px] h-[50px]" src={navImg} alt="" />
        </div>
        <div className="flex-none">
          <button className="flex items-center gap-2">
            <span>$ 6000000000</span>
            <span>Coin</span>
            <img src={coinImg} alt="" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbare;
