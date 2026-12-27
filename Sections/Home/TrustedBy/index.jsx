import React from "react";

export default function TrustedBy() {
  const companyLogos = [
    `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/microsoft_logo.png`,
    `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/zoom_logo.png`,
    `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/rakuten_logo.png`,
    `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/coinbase_logo.png`,
    `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/airbnb_logo.svg`,
    `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/google_logo.svg`,
  ];

  return (
    <section className="flex flex-col items-center px-4 sm:px-12 lg:px-24 xl:px-40 gap-10 text-gray-700 dark:text-white/80 py-8">
      <h3 className="font-semibold text-gray-600 dark:text-gray-300 text-sm sm:text-base">
        Trusted by Leading Companies
      </h3>

      <div className="flex items-center justify-center flex-wrap gap-10 sm:gap-14 m-4">
        {companyLogos.map((logo, index) => (
          <img
            key={index}
            src={logo}
            alt=""
            className="max-h-5 sm:max-h-6 dark:drop-shadow-xl"
          />
        ))}
      </div>
    </section>
  );
}
