import React from "react";

export default function Teams() {
  const teamData = [
    {
      name: "Haley Carter",
      title: "CEO & founder",
      image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/team1.jpg`,
    },
    {
      name: "James Walker",
      title: "Ads manager",
      image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/team2.jpg`,
    },
    {
      name: "Jessica Morgan",
      title: "Vice president",
      image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/team3.jpg`,
    },
    {
      name: "Ashley Bennett",
      title: "Marketing & sales",
      image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/team4.jpg`,
    },
    {
      name: "Emily Parker",
      title: "Content marketer",
      image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/team5.jpg`,
    },
    {
      name: "Ryan Mitchell",
      title: "Content writer",
      image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/team6.jpg`,
    },
    {
      name: "Megan Brooks",
      title: "Performance manager",
      image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/team7.jpg`,
    },
    {
      name: "Amber Foster",
      title: "Senior writer",
      image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/team8.jpg`,
    },
  ];

  return (
    <section
      id="teams"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-24 sm:pt-30 text-gray-800 dark:text-white"
    >
      <div className="text-center mb-4">
        <h2 className="text-3xl sm:text-5xl font-medium text-gray-900 dark:text-white">
          Meet the team
        </h2>
        <p className="max-w-lg text-center text-gray-500 dark:text-white/75 mt-3 mb-6 text-sm sm:text-base">
          From strategy to execution, we craft digital solutions that move your
          business forward.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 max-w-6xl w-full">
        {teamData.map((team, index) => (
          <div
            key={index}
            className="flex max-sm:flex-col items-center gap-5 p-4 rounded-xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-xl shadow-gray-100 dark:shadow-white/5 hover:scale-103 transition-all duration-400"
          >
            <img
              src={team.image}
              alt=""
              className="w-12 h-12 rounded-full object-cover shrink-0"
            />
            <div className="flex-1">
              <h3 className="font-bold text-sm text-gray-900 dark:text-white">
                {team.name}
              </h3>
              <p className="text-xs opacity-60 text-gray-600 dark:text-gray-400">
                {team.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
