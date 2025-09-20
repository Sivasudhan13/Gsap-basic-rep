import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React from "react";

const GsapTo = () => {
  useGSAP(() => {
    gsap.to("#white-box", {
      x: 250,
      repeat: -1,
      yoyo: true,
      rotation: 360,
      duration: 2,
      ease: "bounce.in",
    });
  }, []);

  return (
    <div className="mt-36">
      <div id="white-box" className=" bg-white p-10 rounded-s"></div>
    </div>
  );
};

export default GsapTo;
