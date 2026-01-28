import React from 'react'
import { FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="w-full py-20 h-auto border-b-[1px] border-b-gray-300 flex justify-center items-center">
      <div className="flex flex-col items-center gap-8">
        <h1 className="text-3xl font-bold text-black">PORTFOLIO</h1>
        <div className="flex gap-4">
          <a
            href="https://www.linkedin.com/in/shahrukh-saleem-a15968362/"
            target="_blank"
            rel="noopener noreferrer"
            className="bannerIcon"
            title="LinkedIn"
          >
            <FaLinkedinIn />
          </a>
        </div>
      </div>
    </div>
  );
}

export default Footer
