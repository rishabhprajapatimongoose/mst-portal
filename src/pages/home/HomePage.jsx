import React from "react";
import Hero from "../../components/home/Hero";
import ValidatorSection from "../../components/home/ValidatorSection";

const HomePage = () => {
  return (
    <div className="max-w-400.25 mx-auto flex flex-col gap-20">
      {/* <HomeBackground /> */}
      <Hero />
      <ValidatorSection />
    </div>
  );
};

export default HomePage;
