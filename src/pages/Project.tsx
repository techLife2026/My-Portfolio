
import { BsArrowUpRight } from "react-icons/bs";

import port from "../../src/assets/Screenshot (2).png";
import people from "../../src/assets/IMG/Screenshot (13).png";
import stores from "../../src/assets/Screenshot (4).png";
import port2 from "../../src/assets/Screenshot (3).png";

const projects = [
  {
    title: "Damilola Stores",
    description: "An online store for phones, laptops and accessories.",
    image: stores,
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    live: "https://damilolastore.tech123.workers.dev/",
    github: "https://github.com/techLife2026/FirstForm",
  },
  {
    title: "Dami-Clean car wash",
    description:
      "Professional car washing and vehicle detailing services.",
    image: people,
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    live: "",
    github: "",
  },
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio showcasing my skills, projects and development journey.",
    image: port,
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    live: "https://saka-damilola-portfolio.vercel.app/",
    github: "https://github.com/techLife2026/My-Portfolio",
  },
  {
    title: "Damilola Foods",
    description:
      "An online store for food, groceries and delicious meals.",
    image: port2,
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    live: "https://damilolafoods.vercel.app/",
    github: "https://github.com/techLife2026/Damilola-foods-website",
  },
];

const Project = () => {
  return (
    <div
      id="project"
      className="min-h-screen w-full gap-10 pb-20 pt-20 lg:pt-9 lg:pb-10 bg-[#09090F] text-white flex flex-col font-ysabeau justify-center items-center"
    >
      <div className="w-full flex flex-col justify-center items-center gap-2 text-center">
        <p className="text-xs lg:text-sm text-purple-500 font-medium">
          MY RECENT WORK
        </p>

        <p className="text-2xl lg:text-4xl font-bold">
          Featured Projects
        </p>

        <div className="w-20 h-1 bg-purple-500 rounded-lg"></div>

        <div className="font-normal text-sm lg:text-lg">
          Some projects I've worked on
        </div>
      </div>

      <div className="w-[90%] gap-20 flex flex-wrap justify-center items-center lg:items-start">
        {projects.map((project, index) => (
          <div
            key={index}
            className="w-68 lg:w-130 min-h-90 pb-4 lg:pb-0 lg:h-130 flex flex-col justify-start items-center gap-2 rounded-2xl outline outline-solid outline-gray-700"
          >
            <div className="w-68 lg:w-130 h-55 lg:h-70 rounded-t-2xl">
              <img
                src={project.image}
                className="w-full h-40 lg:h-70 object-cover rounded-t-2xl"
                alt={project.title}
              />
            </div>

            <div className="w-[90%] lg:w-[80%] flex flex-col gap-1 lg:gap-2">
              <p className="text-xl lg:text-2xl text-purple-600 font-semibold">
                {project.title}
              </p>

              <p className="font-normal text-sm lg:text-lg">
                {project.description}
              </p>

              <div className="flex flex-wrap justify-start items-center gap-2">
                {project.technologies.map((technology) => (
                  <p
                    key={technology}
                    className="text-sm lg:text-lg bg-purple-950 font-medium text-purple-500 py-1 px-4 rounded-3xl"
                  >
                    {technology}
                  </p>
                ))}
              </div>

              <div className="flex flex-wrap justify-start gap-2 lg:gap-7 items-center">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm lg:text-2xl flex items-center gap-1 font-semibold text-purple-600"
                  >
                    View live site
                    <BsArrowUpRight className="text-xs lg:text-lg text-white" />
                  </a>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm lg:text-2xl flex items-center gap-1 font-semibold text-purple-600"
                  >
                    Sources on GitHub
                    <BsArrowUpRight className="text-xs lg:text-lg text-white" />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Project;
