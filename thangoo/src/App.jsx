import React from "react";
import GsapTo from "./components/gsapto";
import GsapFrom from "./components/GsapFrom";
import GsapFT from "./components/GsapFT";
import GsapTimeLine from "./components/GsapTimeLine";
import GsapStager from "./components/GsapStager";
import GsapScrollTrigger from "./components/GsapScrollTrigger";
import GsapText from "./components/GsapText";

export default function App() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900 text-5xl text-white flex-col">
      <h1 className="text-4xl font-bold  text-red-300 mb-11">
        Hello this is gsap componets page 🚀
      </h1>
      <p>This to gsap</p>
      <GsapTo />
      <p className="mt-10">this from gsap</p>
      <GsapFrom />
      <p className="mt-10">this fromTo gsap</p>
      <GsapFT />
      <p className="mt-10">this Stagger gsap</p>
      <GsapStager />
      <p className="mt-10">this timeLine gsap</p>
      <GsapTimeLine />
      <p className="mt-10 mb-20">this scroll trigger gsap</p>

      <GsapScrollTrigger />
      <p className="mt-10 mb-20">this Text gsap</p>
      <GsapText />
      <div className=" mt-20">
        <p>end os gsap learn basic</p>
      </div>
      <div className=" mt-20">
        <p>end os gsap learn basic</p>
      </div>
    </div>
  );
}
