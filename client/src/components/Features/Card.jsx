import React from 'react'
import { HiArrowRight } from "react-icons/hi";

const Card = ({title,subTitle,icon}) => {
  return (
    <div className="w-full px-12 h-80 py-10 rounded-lg shadow-shadowOne flex items-center bg-white group hover:bg-gradient-to-b hover:from-gray-100 hover:to-white transition-colors duration-100 group">
      <div className="flex flex-col items-center gap-6 w-full">
        <span className="text-5xl text-primary">{icon}</span>
        <div className="flex flex-col gap-2 items-center">
          <h2 className="text-xl md:text-2xl font-titleFont font-bold text-gray-800 text-center">
            {title}
          </h2>
          {subTitle && <p className="base text-textLight font-medium text-center">{subTitle}</p>}
        </div>
      </div>
    </div>
  );
}

export default Card
