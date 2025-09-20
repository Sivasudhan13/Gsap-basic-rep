import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React from "react";

const GsapStager = () => {
  useGSAP(() => {
    gsap.to(".box-stagger", {
      y: 250,
      borderRadius: "50%",
      repeat: -1,
      rotation: 360,
      duration: 2,
      yoyo: true,
      //stagger: 0.5,
      stagger: {
        amount: 1.5,
        grid: [2, 1],
        axis: "y",
        ease: "circ.inOut",
        from: "center",
      },
    });
  });
  return (
    <div className="flex gap-3 mt-10">
      <div className="bg-blue-200 box-stagger p-14"></div>
      <div className="bg-blue-300 box-stagger p-14"></div>
      <div className="bg-blue-200 box-stagger p-14"></div>
      <div className="bg-blue-300 box-stagger p-14"></div>
      <div className="bg-blue-400 box-stagger p-14"></div>
      <div className="bg-blue-500 box-stagger p-14"></div>
      <div className="bg-blue-600 box-stagger p-14"></div>
      <div className="bg-blue-700 box-stagger p-14"></div>
    </div>
  );
};

export default GsapStager;
