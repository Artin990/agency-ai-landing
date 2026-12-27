import React from "react";
import ServiceCard from "./ServiceCard";

export default function Services() {
  const servicesData = [
    {
      title: "Advertising",
      description:
        "We turn bold ideas into powerful digital solutions that connect, engage...",
      icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/ads_icon.svg`,
    },
    {
      title: "Content marketing",
      description: "We help you execute your plan and deliver results.",
      icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/marketing_icon.svg`,
    },
    {
      title: "Content writing",
      description:
        "We help you create a marketing strategy that drives results.",
      icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/content_icon.svg`,
    },
    {
      title: "Social media",
      description:
        "We help you build a strong social media presence and engage with your audience.",
      icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/social_icon.svg`,
    },
  ];

  return (
    <section
      id="services"
      className="relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-20 sm:pt-30 text-gray-700 dark:text-white"
    >
      <img
        src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/bgImage2.png`}
        alt=""
        className="absolute -top-110 -left-70 -z-1 dark:hidden pointer-events-none"
      />

      <div className="text-center mb-4">
        <h2 className="text-3xl sm:text-5xl font-medium text-gray-900 dark:text-white">
          How can we help?
        </h2>
        <p className="max-w-lg text-center text-gray-500 dark:text-white/75 mt-3 mb-6 text-sm sm:text-base">
          From strategy to execution, we craft digital solutions that move your
          business forward.
        </p>
      </div>

      <div className="flex flex-col md:grid grid-cols-2 max-w-5xl w-full">
        {servicesData.map((service, index) => (
          <ServiceCard key={index} service={service} index={index} />
        ))}
      </div>
    </section>
  );
}
