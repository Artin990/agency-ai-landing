'use client'
import React, { useState } from "react";
import { getTheme } from "@/Context/ThemeContext";

export default function Header() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isDark, toggleTheme } = getTheme();

  return (
    <div className="flex justify-between items-center px-4 sm:px-12 lg:px-24 xl:px-40 py-4 sticky top-0 z-20 backdrop-blur-xl font-medium bg-white/50 dark:bg-gray-900/70 transition-colors">
      <a href="#hero">
        <img
          src={isDark ? `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/logo_dark.svg` : `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/logo.svg`}
          alt=""
          className="w-32 sm:w-40 cursor-pointer"
        />
      </a>

      <div
        className={`text-gray-700 dark:text-white sm:text-sm ${
          !sidebarOpen
            ? "max-sm:w-0 overflow-hidden"
            : "max-sm:w-60 max-sm:pl-10"
        } max-sm:fixed top-0 bottom-0 right-0 max-sm:min-h-screen max-sm:h-full max-sm:flex-col max-sm:bg-[#5044e5] max-sm:text-white max-sm:pt-20 flex sm:items-center gap-5 transition-all z-30`}
      >
        <img
          src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/close_icon.svg`}
          alt=""
          className="w-5 absolute right-4 top-4 sm:hidden cursor-pointer"
          onClick={() => setSidebarOpen(false)}
        />

        <a
          onClick={() => setSidebarOpen(false)}
          href="#hero"
          className="sm:hover:border-b"
        >
          Home
        </a>
        <a
          onClick={() => setSidebarOpen(false)}
          href="#services"
          className="sm:hover:border-b"
        >
          Services
        </a>
        <a
          onClick={() => setSidebarOpen(false)}
          href="#our-work"
          className="sm:hover:border-b"
        >
          Our Work
        </a>
        <a
          onClick={() => setSidebarOpen(false)}
          href="#contact-us"
          className="sm:hover:border-b"
        >
          Contact Us
        </a>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <button onClick={toggleTheme} className="cursor-pointer">
          {isDark ? (
            <img
              src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/sun_icon.svg`}
              alt=""
              className="size-8.5 p-1.5 border border-gray-500 rounded-full"
            />
          ) : (
            <img
              src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/moon_icon.svg`}
              alt=""
              className="size-8.5 p-1.5 border border-gray-500 rounded-full"
            />
          )}
        </button>

        <img
          src={
            isDark
              ? `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/menu_icon_dark.svg`
              : `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/menu_icon.svg`
          }
          alt=""
          onClick={() => setSidebarOpen(true)}
          className="w-8 sm:hidden cursor-pointer"
        />

        <a
          href="#contact-us"
          className="text-sm max-sm:hidden flex items-center gap-2 bg-[#5044e5] text-white px-6 py-2 rounded-full cursor-pointer hover:scale-103 transition-all"
        >
          Connect <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/arrow_icon.svg`} width={14} alt="" />
        </a>
      </div>
    </div>
  );
}
