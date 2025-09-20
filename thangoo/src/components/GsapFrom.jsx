import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React from "react";

const GsapFrom = () => {
  useGSAP(() => {
    gsap.from("#green-box", {
      x: 250,
      repeat: -1,
      yoyo: true,
      duration: 2,
      ease: "elastic",
    });
  });
  return (
    <div>
      <div className="mt-36">
        <div id="green-box" className=" bg-green-800 p-10 rounded-s"></div>
      </div>
    </div>
  );
};

export default GsapFrom;
