import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React from "react";

const GsapFT = () => {
  useGSAP(() => {
    gsap.fromTo(
      "#yellow-box",
      {
        x: 0,
        borderRadius: "0%",
        rotation: 0,
      },
      {
        x: 250,
        repeat: -1,
        yoyo: true,
        borderRadius: "100%",
        rotation: 360,
        duration: 2,
        ease: "bounce.in",
      }
    );
  }, []);
  return (
    <div>
      <div className="mt-36">
        <div id="yellow-box" className=" bg-yellow-800 p-10 rounded-s"></div>
      </div>
    </div>
  );
};

export default GsapFT;
