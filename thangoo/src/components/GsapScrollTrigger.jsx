import React, { useRef } from "react";
import { ScrollTrigger } from "gsap/all";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger);
const GsapScrollTrigger = () => {
  const scrollRef = useRef();
  useGSAP(
    () => {
      const boxes = gsap.utils.toArray(scrollRef.current.children);
      boxes.forEach((box) => {
        gsap.to(box, {
          //x: 150,
          x: 150 * (boxes.indexOf(box) + 5),
          rotation: 360,
          borderRadius: "100%",
          scale: 1.5,
          scrollTrigger: {
            trigger: box,
            start: "bottom bottom",
            end: "top 10%",
            scrub: true,
          },
          ease: "power1.inOut",
        });
      });
    },
    { scope: scrollRef }
  );
  return (
    <div className="mt-24 mb-60">
      <p className="mb-80">GsapScrollTrigger gap for proper view</p>
      <div className="gap-5 flex mt-8 mb-44" ref={scrollRef}>
        <div className="bg-orange-500 w-20 h-20 p-20  boxes"></div>
        <div className="bg-orange-500  mt-24 p-20  boxes"></div>
      </div>
    </div>
  );
};

export default GsapScrollTrigger;
