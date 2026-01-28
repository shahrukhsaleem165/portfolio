import React from 'react'
import { FaPencilRuler, FaFileCode, FaRegFileAlt } from "react-icons/fa";
import { SiAntdesign } from "react-icons/si";
import Card from './Card';

const Features = () => {
  return (
    <section
      id="features"
      className="w-full py-20 border-b-[1px] border-b-gray-200"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-20">
        <Card
          title="Web Design"
          icon={<FaPencilRuler />}
        />
        <Card
          title="Ui/Ux Design"
          icon={<SiAntdesign />}
        />
        <Card
          title="Custom Post Types"
          icon={<FaFileCode />}
        />
        <Card
          title="Custom Pages"
          icon={<FaRegFileAlt />}
        />
      </div>
    </section>
  );
}

export default Features
