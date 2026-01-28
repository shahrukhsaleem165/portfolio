import React from 'react'

const ExperienceLevel = () => {
  return (
    <section className="w-full py-10 border-b-[1px] border-b-gray-200">
      <div className="w-full bg-gray-100 rounded-3xl p-8 lgl:p-16 flex flex-col items-center justify-center gap-8">
        <div className="flex flex-col lgl:flex-row items-center gap-6 lgl:gap-10">
          <h1 className="text-8xl lgl:text-9xl font-bold text-primary">2</h1>
          <div className="flex flex-col gap-2">
            <h2 className="text-4xl lgl:text-5xl font-bold text-black tracking-wide text-center leading-[1.3]">
              Months Web Developer Intern <br /> in Aykays Agency
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExperienceLevel
