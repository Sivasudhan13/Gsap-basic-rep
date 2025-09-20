import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React from "react";

const GsapTimeLine = () => {
  const timeline = gsap.timeline({
    repeat: -1,
    repeatDelay: 1,
    yoyo: true,
  });

  useGSAP(() => {
    timeline.to("#red-box", {
      x: 250,
      rotation: 360,
      borderRadius: "100%",
      duration: 2,
      ease: "back.inOut",
    });

    timeline.to("#red-box", {
      y: 250,
      rotation: 360,
      borderRadius: "100%",
      duration: 2,
      scale: 2,

      ease: "back.inOut",
    });
    timeline.to("#red-box", {
      x: 500,
      rotation: 360,
      borderRadius: "8px",
      duration: 2,
      scale: 2,
      ease: "back.inOut",
    });
  });
  return (
    <>
      <div>
        <div className="mt-36">
          <div id="red-box" className=" bg-red-600 p-10 rounded-s"></div>
        </div>
      </div>
      <div>
        <button
          className="bg-white rounded-lg text-black"
          onClick={() => {
            if (timeline.paused()) {
              timeline.play();
            } else {
              timeline.pause();
            }
          }}
        >
          play/pause
        </button>
      </div>
    </>
  );
};

export default GsapTimeLine;
