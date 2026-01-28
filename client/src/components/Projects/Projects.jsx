import React from 'react'
import ProjectsCard from './ProjectsCard';

const Projects = () => {
  return (
    <section
      id="projects"
      className="w-full py-20 border-b-[1px] border-b-gray-200"
    >
      <div className="flex justify-center items-center text-center">
        <div className="flex flex-col gap-4 font-titleFont mb-14">
          <h3 className="text-sm uppercase font-light text-primary tracking-wide">
            VISIT MY PORTFOLIO AND KEEP YOUR FEEDBACK
          </h3>
          <h1 className="text-4xl md:text-5xl text-black font-bold capitalize">
            My Projects
          </h1>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-14">
        <ProjectsCard
          title="Arsal Khan"
          des="A wellness and productivity mentorship platform where I implemented custom pages and optimized the user experience."
          src="/Screenshot 2026-01-13 143903.png"
          link="https://tw.arsalkhan.com/"
        />
        <ProjectsCard
          title="Pak Talent Academy"
          des="A premier educational institution in North Karachi offering quality education and technical training."
          src="/pak.png"
          link="https://paktalent.aykays.com/"
        />
        <ProjectsCard
          title="Volunteer Management System"
          des="A volunteer management system with authentication and event tracking."
          src="/Screenshot 2026-01-13 144819.png"
          link="https://event-management-system-15904.web.app/login"
        />
        <ProjectsCard
          title="Robo Landing Page"
          des="An Elementor-based landing page for Robo Negotiator, focused on conversions."
          src="/Screenshot 2026-01-16 141220.png"
          link="https://dev-aykays.pantheonsite.io/robo/"
        />
        <ProjectsCard
          title="Personal Portfolio"
          des="A minimal dashboard interface exploring layouts, cards, and metrics visualization."
          src="/Screenshot .png"
          link="https://clinquant-blancmange-b38ac4.netlify.app/"
          githubLink="https://github.com/shahrukhsaleem165/personal-portfolio-"
        />
        <ProjectsCard
          title="Ecommerce Store"
          des="A modern ecommerce platform featuring new collections, product listings, and a community-driven shopping experience."
          src="/Screenshot 2026-01-22 194505.png"
          link="https://ecommerce-faqr.vercel.app/"
        />
      </div>
    </section>
  );
}

export default Projects
