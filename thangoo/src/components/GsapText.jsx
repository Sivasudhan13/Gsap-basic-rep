import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React from "react";

const GsapText = () => {
  useGSAP(() => {
    gsap.to("#head", {
      ease: "power1.inOut",
      opacity: 1,
      y: 0,
    });
    gsap.fromTo(
      ".parah",
      {
        opacity: 0,
        y: 20,
      },
      {
        opacity: 1,
        y: 0,
        delay: 1,
        stagger: 0.5,
      }
    );
  });
  return (
    <div>
      <h1 className="mt-10 text-white text-5xl " id="head">
        Devel<span className="text-yellow-400">oper</span>
      </h1>
      <p className="mt-10 text-3xl parah ">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Natus culpa,
        itaque vitae voluptatum ad modi impedit iure quae, necessitatibus at
        optio blanditiis dolorem illo sint iste illum aspernatur repudiandae
        aliquam rerum animi, quos numquam. Sed.
      </p>
    </div>
  );
};

export default GsapText;
