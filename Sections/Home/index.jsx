import React from "react";
import Hero from "./Hero";
import TrustedBy from "./TrustedBy";
import Services from "./Services";
import OurWork from "./OurWork";
import Teams from "./Teams";
import Contact from "./Contact";

export default function Home() {
  return (
    <div className="w-full overflow-hidden text-gray-700 dark:text-white">
      <Hero />
      <TrustedBy />
      <Services />
      <OurWork />
      <Teams />
      <Contact />
    </div>
  );
}
