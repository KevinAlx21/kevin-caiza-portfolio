import ProjectCard from "./ProjectCard";

export default function Projects() {
  const projects = [
    {
      title: "Renito App",
      description:
        "Tienda online completa con carrito, pagos con Stripe, panel de administrador y autenticación.",
      image: "/regalito.jpg",
      github: "https://github.com",
      live: "https://ecommerce-demo.com",
      tags: ["Next.js", "Stripe", "Prisma"],
    },
    {
      title: "Portfolio Pro",
      description:
        "Mi portafolio personal desarrollado con Next.js 14, Tailwind y optimización SEO.",
      image: "/portfolio.jpg",
      github: "https://github.com",
      live: "https://mi-portafolio.com",
      tags: ["Next.js", "Tailwind", "SEO"],
    },
    {
      title: "API REST Node",
      description:
        "API completa con Express, MongoDB, JWT, control de acceso y arquitectura Clean Code.",
      image: "/api.jpg",
      github: "https://github.com",
      live: "#",
      tags: ["Node.js", "Express", "MongoDB"],
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-950">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Proyectos
        </h2>

        <p className="text-center text-gray-400 mb-12 text-lg">
          Algunos de los proyectos en los que he trabajado
        </p>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, i) => (
            <ProjectCard key={i} {...project} />
          ))}
        </div>

      </div>
    </section>
  );
}
