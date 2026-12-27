import React from "react";

export default function OurWork() {
  const workData = [
    {
      title: "Mobile app marketing",
      description:
        "We turn bold ideas into powerful digital solutions that connect...",
      image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/work_mobile_app.png`,
    },
    {
      title: "Dashboard management",
      description: "We help you execute your plan and deliver results.",
      image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/work_dashboard_management.png`,
    },
    {
      title: "Fitness app promotion",
      description:
        "We help you create a marketing strategy that drives results.",
      image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/work_fitness_app.png`,
    },
  ];

  return (
    <section
      id="our-work"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-24 sm:pt-30 text-gray-700 dark:text-white"
    >
      <div className="text-center mb-4">
        <h2 className="text-3xl sm:text-5xl font-medium text-gray-900 dark:text-white">
          Our latest work
        </h2>
        <p className="max-w-lg text-center text-gray-500 dark:text-white/75 mt-3 mb-6 text-sm sm:text-base">
          From strategy to execution, we craft digital solutions that move your
          business forward.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
        {workData.map((work, index) => (
          <div
            key={index}
            className="hover:scale-102 duration-500 transition-all cursor-pointer"
          >
            <img src={work.image} alt="" className="w-full rounded-xl" />
            <h3 className="mt-3 mb-2 text-lg font-semibold text-gray-900 dark:text-white">
              {work.title}
            </h3>
            <p className="text-sm opacity-60 w-5/6 text-gray-600 dark:text-gray-400">
              {work.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
