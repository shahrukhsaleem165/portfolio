import React from 'react'
import { BsGithub } from "react-icons/bs";
import { FaGlobe } from "react-icons/fa";

const ProjectsCard = ({ title, des, src, link, githubLink }) => {
  return (
    <div className="w-full p-4 xl:px-12 h-auto xl:py-10 rounded-lg shadow-shadowOne flex flex-col bg-white group hover:bg-gradient-to-b hover:from-gray-100 hover:to-white transition-colors duration-1000">
      <div className="w-full h-[80%] overflow-hidden rounded-lg">
        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-full block cursor-pointer"
          >
            <img
              className="w-full h-60 object-cover group-hover:scale-110 duration-300 cursor-pointer"
              src={src}
              alt="src"
            />
          </a>
        ) : (
          <img
            className="w-full h-60 object-cover group-hover:scale-110 duration-300 cursor-pointer"
            src={src}
            alt="src"
          />
        )}
      </div>
      <div className="w-full mt-5 flex flex-col  gap-6">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-base uppercase text-primary font-normal">
              {link ? (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-black duration-300 cursor-pointer"
                >
                  {title}
                </a>
              ) : (
                title
              )}
            </h3>
            <div className="flex gap-2">
            {githubLink ? (
              <a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg w-10 h-10 rounded-full bg-gray-200 inline-flex justify-center items-center text-gray-600 hover:text-primary duration-300 cursor-pointer"
              >
                <BsGithub />
              </a>
            ) : (
              <span className="text-lg w-10 h-10 rounded-full bg-gray-200 inline-flex justify-center items-center text-gray-400 cursor-not-allowed">
                <BsGithub />
              </span>
            )}
            {link ? (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg w-10 h-10 rounded-full bg-gray-200 inline-flex justify-center items-center text-gray-600 hover:text-primary duration-300 cursor-pointer"
                  title="View live site"
                >
                  <FaGlobe />
                </a>
              ) : (
                <span className="text-lg w-10 h-10 rounded-full bg-gray-200 inline-flex justify-center items-center text-gray-400 cursor-not-allowed">
                  <FaGlobe />
                </span>
              )}
            </div>
          </div>
          <p className="text-sm tracking-wide mt-3 text-textLight hover:text-black duration-300">
            {des}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProjectsCard
