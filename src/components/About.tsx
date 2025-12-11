"use client";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiPhp,
  SiTailwindcss,
  SiGit,
  SiJavascript,
} from "react-icons/si";

export default function About() {
  const skills = [
    { name: "Next.js", icon: <SiNextdotjs /> },
    { name: "React", icon: <SiReact /> },
    { name: "TypeScript", icon: <SiTypescript /> },
    { name: "JavaScript", icon: <SiJavascript /> },
    { name: "Node.js", icon: <SiNodedotjs /> },
    { name: "Express", icon: <SiExpress /> },
    { name: "MongoDB", icon: <SiMongodb /> },
    { name: "PostgreSQL", icon: <SiPostgresql /> },
    { name: "PHP", icon: <SiPhp /> },
    { name: "TailwindCSS", icon: <SiTailwindcss /> },
    { name: "Git", icon: <SiGit /> },
  ];

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Sobre mí
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Texto */}
          <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              Soy un desarrollador Full Stack enfocado en crear aplicaciones modernas,
              rápidas y escalables. Trabajo tanto en frontend como backend, utilizando 
              tecnologías como React, Next.js, Node.js y bases de datos SQL/NoSQL.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed">
              Me apasiona aprender, mejorar mis proyectos y mantener buenas prácticas.
              Disfruto crear interfaces limpias, APIs eficientes y soluciones que ayuden
              a las personas.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed">
              Cuando no estoy programando, me gusta la música, los videojuegos y seguir 
              aprendiendo nuevas tecnologías.
            </p>
          </div>

          {/* SKILLS */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-cyan-400">
              Tecnologías que uso
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {skills.map((skill) => (
                <div
                  key={skill.name}
                  className="bg-gray-800 flex flex-col items-center gap-2 px-6 py-4 rounded-lg text-center hover:bg-gray-700 transition cursor-pointer border border-gray-700 hover:border-cyan-400"
                >
                  <div className="text-3xl text-cyan-400">
                    {skill.icon}
                  </div>
                  <span className="text-white text-sm">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
