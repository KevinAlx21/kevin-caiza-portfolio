import Image from "next/image";
import Link from "next/link";

type Project = {
  title: string;
  description: string;
  image: string;
  github: string;
  live: string;
  tags: string[];
};

export default function ProjectCard({
  title,
  description,
  image,
  github,
  live,
  tags,
}: Project) {
  return (
    <div className="bg-gray-900/60 backdrop-blur-md border border-gray-800 rounded-2xl overflow-hidden 
    hover:shadow-xl hover:shadow-cyan-500/10 hover:-translate-y-2 transition-all duration-300">

      {/* Imagen */}
      <div className="relative w-full h-48">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="100%"
        />
      </div>

      {/* Contenido */}
      <div className="p-6">
        <h3 className="text-2xl font-bold mb-2 text-white">{title}</h3>

        <p className="text-gray-400 mb-4 leading-relaxed">{description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Botones */}
        <div className="flex items-center gap-4">

          <Link
            href={github}
            target="_blank"
            className="px-4 py-2 rounded-lg border border-gray-700 text-gray-300 hover:text-white hover:border-cyan-400 transition"
          >
            GitHub
          </Link>

          <Link
            href={live}
            target="_blank"
            className="px-4 py-2 rounded-lg bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
          >
            Ver demo
          </Link>

        </div>
      </div>
    </div>
  );
}
