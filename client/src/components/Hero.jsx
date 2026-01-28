import React from 'react'
import { useTypewriter, Cursor } from "react-simple-typewriter";
import { FaLinkedinIn } from "react-icons/fa";
import { SiElementor, SiPhp, SiHtml5, SiCss3, SiJavascript } from "react-icons/si";

const Hero = () => {
  const [text] = useTypewriter({
    words: ["a Wordpress Developer.", "a Professional Coder.", "a UI/UX Designer."],
    loop: true,
    typeSpeed: 20,
    deleteSpeed: 10,
    delaySpeed: 2000,
  });
  return (
    <section
      id="home"
      className="w-full pt-10 pb-20 flex flex-col gap-10 xl:gap-0 lgl:flex-row items-center border-b-[1px] font-titleFont border-b-gray-200 relative overflow-hidden"
    >
      <div className="w-full lgl:w-1/2 flex flex-col gap-20 z-10">
        <div className="flex flex-col gap-5">
          <h4 className="text-sm font-normal uppercase tracking-widest text-textLight">HELLO</h4>
          <h1 className="text-6xl font-bold text-black">
            I'm <span className="text-black">Shahrukh</span> <br />
            <span className="text-primary">
              {text}
              <Cursor cursorStyle="|" cursorColor="#ff014f" />
            </span>
          </h1>
          <p className="text-base font-bodyFont leading-6 tracking-wide text-textLight">
            I use animation as a third dimension by which to simplify experiences
            and kuiding thro each and every interaction. I'm not adding motion
            just to spruce things up, but doing it in ways that.
          </p>
        </div>
        <div className="flex flex-col xl:flex-row gap-6 lgl:gap-0 justify-between">
          <div>
            <h2 className="text-base uppercase font-titleFont mb-4 text-black">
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
          <div>
            <h2 className="text-base uppercase font-titleFont mb-4 text-black">
              Best Skill on
            </h2>
            <div className="flex gap-4">
              <span className="bannerIcon">
                <SiElementor />
              </span>
              <span className="bannerIcon">
                <SiPhp />
              </span>
              <span className="bannerIcon">
                <SiHtml5 />
              </span>
              <span className="bannerIcon">
                <SiCss3 />
              </span>
              <span className="bannerIcon">
                <SiJavascript />
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full lgl:w-1/2 flex justify-center items-center relative z-10">
        <img
          className="w-[300px] h-[400px] lgl:w-[500px] lgl:h-[680px] z-10 object-cover drop-shadow-2xl"
          src="/banner.png"
          alt="hero"
        />
      </div>
    </section>
  );
}

export default Hero
