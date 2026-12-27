'use client'
import React, { useState } from "react";
import useFormFields from "@/Hooks/useFormFields";
import Notify from "@/Utils/Notify";

export default function Contact() {
  const [fields, handleChange, setFields] = useFormFields({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();

    if (!fields.name.trim() || !fields.email.trim() || !fields.message.trim()) {
      Notify("error", "Please fill in all the required fields.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      Notify("success", "Thank you! Your message has been sent successfully.");
      setFields({
        name: "",
        email: "",
        message: "",
      });
    }, 1000);
  };

  return (
    <section
      id="contact-us"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-24 sm:pt-30 text-gray-700 dark:text-white"
    >
      <div className="text-center mb-4">
        <h2 className="text-3xl sm:text-5xl font-medium text-gray-900 dark:text-white">
          Reach out to us
        </h2>
        <p className="max-w-lg text-center text-gray-500 dark:text-white/75 mt-3 mb-6 text-sm sm:text-base">
          From strategy to execution, we craft digital solutions that move your
          business forward.
        </p>
      </div>

      <form
        onSubmit={handleContactSubmit}
        className="grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full"
      >
        <div>
          <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Your name
          </p>
          <div className="flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900">
            <img
              src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/person_icon.svg`}
              alt=""
              className="w-4 h-auto my-auto opacity-70 dark:invert"
            />
            <input
              name="name"
              value={fields.name}
              onChange={handleChange}
              type="text"
              placeholder="Enter your name"
              className="w-full p-3 text-sm outline-none bg-transparent"
              required
            />
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Email id
          </p>
          <div className="flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900">
            <img
              src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/email_icon.svg`}
              alt=""
              className="w-4 h-auto my-auto opacity-70 dark:invert"
            />
            <input
              name="email"
              value={fields.email}
              onChange={handleChange}
              type="email"
              placeholder="Enter your email"
              className="w-full p-3 text-sm outline-none bg-transparent"
              required
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Message
          </p>
          <textarea
            name="message"
            value={fields.message}
            onChange={handleChange}
            rows={8}
            placeholder="Enter your message"
            className="w-full p-3 text-sm outline-none rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-max flex items-center gap-2 bg-[#5044E5] hover:bg-[#4338ca] text-white text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-103 transition-all disabled:opacity-70"
        >
          <span>{loading ? "Submitting..." : "Submit"}</span>
          <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/arrow_icon.svg`} alt="" className="w-4 h-auto" />
        </button>
      </form>
    </section>
  );
}
