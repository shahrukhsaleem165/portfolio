import React, { useState } from 'react'
import { Link } from 'react-scroll';
import { FiMenu } from "react-icons/fi";
import { MdClose } from "react-icons/md";
import { FaLinkedinIn } from "react-icons/fa";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const navLinks = [];

  return (
    <div className="w-full h-24 sticky top-0 z-50 bg-body mx-auto flex justify-between items-center font-titleFont border-b-[1px] border-b-gray-200 px-4">
      <div>
        {/* Placeholder for Logo */}
        <h1 className="text-3xl font-bold text-black">PORTFOLIO</h1>
      </div>
      <div>
        <ul className="hidden mdl:inline-flex items-center gap-6 lg:gap-10">
          {navLinks.map(({ _id, title, link }) => (
            <li
              className="text-base font-normal text-textLight tracking-wide cursor-pointer hover:text-primary duration-300"
              key={_id}
            >
              <Link
                activeClass="active"
                to={link}
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
              >
                {title}
              </Link>
            </li>
          ))}
        </ul>
        <span
          onClick={() => setShowMenu(!showMenu)}
          className="text-xl mdl:hidden bg-white w-10 h-10 inline-flex items-center justify-center rounded-full text-primary cursor-pointer shadow-shadowOne"
        >
          <FiMenu />
        </span>
        {showMenu && (
          <div className="w-[80%] h-screen overflow-scroll absolute top-0 left-0 bg-white p-4 scrollbar-hide shadow-shadowOne">
            <div className="flex flex-col gap-8 py-2 relative">
              <div>
                <h1 className="text-3xl font-bold text-black mb-4">PORTFOLIO</h1>
                <p className="text-sm text-textLight mt-2">
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                  Earum soluta perspiciatis molestias enim cum repellat, magnam
                  exercitationem distinctio aliquid nam.
                </p>
              </div>
              <ul className="flex flex-col gap-4">
                {navLinks.map((item) => (
                  <li
                    key={item._id}
                    className="text-base font-normal text-textLight tracking-wide cursor-pointer hover:text-primary duration-300"
                  >
                    <Link
                      onClick={() => setShowMenu(false)}
                      activeClass="active"
                      to={item.link}
                      spy={true}
                      smooth={true}
                      offset={-70}
                      duration={500}
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-4">
                <h2 className="text-base uppercase font-titleFont mb-4">
                  Find me in
                </h2>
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
              <span
                onClick={() => setShowMenu(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-primary duration-300 text-2xl cursor-pointer"
              >
                <MdClose />
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar
