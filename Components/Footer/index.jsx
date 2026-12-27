'use client'
import React, { useState } from "react";
import { getTheme } from "@/Context/ThemeContext";
import Notify from "@/Utils/Notify";

export default function Footer() {
  const { isDark } = getTheme();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      Notify("error", "Please enter your email");
      return;
    }
    Notify("success", "Subscribed successfully!");
    setEmail("");
  };

  const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "Services", href: "#services" },
    { label: "Our Work", href: "#our-work" },
    { label: "Contact Us", href: "#contact-us" },
  ];

  return (
    <footer className="bg-slate-50 dark:bg-gray-900 pt-10 sm:pt-16 mt-20 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40 transition-colors duration-300">
      <div className="flex justify-between lg:items-center max-lg:flex-col gap-10">
        <div className="space-y-5 text-sm text-gray-700 dark:text-gray-400">
          <img
            src={isDark ? `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/logo_dark.svg` : `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/logo.svg`}
            alt=""
            className="w-32 sm:w-44"
          />
          <p className="max-w-md leading-relaxed">
            From strategy to execution, we craft digital solutions that move your
            business forward.
          </p>

          <ul className="flex gap-8 font-medium">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="hover:text-[#5044E5] dark:hover:text-[#636ef7] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-gray-600 dark:text-gray-400 max-w-md w-full">
          <h3 className="font-semibold text-gray-900 dark:text-white text-base">
            Subscribe to our newsletter
          </h3>
          <p className="text-sm mt-2 mb-6">
            The latest news, articles, and resources, sent to your inbox weekly.
          </p>

          <form onSubmit={handleSubscribe} className="flex gap-2 text-sm">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full p-3 text-sm outline-none rounded-lg dark:text-gray-200 bg-transparent border border-gray-300 dark:border-gray-600 focus:border-[#5044E5]"
            />
            <button
              type="submit"
              className="bg-[#5044E5] hover:bg-[#4338ca] text-white font-medium rounded-lg px-6 py-2.5 transition-colors cursor-pointer shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <hr className="border-gray-200 dark:border-gray-800 my-8" />

      <div className="pb-8 text-sm text-gray-500 flex justify-between items-center gap-4 flex-wrap">
        <p>© {new Date().getFullYear()} agency.ai - All Rights Reserved.</p>
        <div className="flex items-center gap-5">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="opacity-70 hover:opacity-100 transition-opacity"
          >
            <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/facebook_icon.svg`} alt="" className="w-4 h-4 dark:invert" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Twitter"
            className="opacity-70 hover:opacity-100 transition-opacity"
          >
            <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/twitter_icon.svg`} alt="" className="w-4 h-4 dark:invert" />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="opacity-70 hover:opacity-100 transition-opacity"
          >
            <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/instagram_icon.svg`} alt="" className="w-4 h-4 dark:invert" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="opacity-70 hover:opacity-100 transition-opacity"
          >
            <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/linkedin_icon.svg`} alt="" className="w-4 h-4 dark:invert" />
          </a>
        </div>
      </div>
    </footer>
  );
}
