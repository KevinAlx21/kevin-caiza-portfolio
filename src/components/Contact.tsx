import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-b from-gray-950 to-gray-900"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">

        {/* Título */}
        <h2 className="text-4xl md:text-5xl font-bold mb-6">¿Hablamos?</h2>

        {/* Texto */}
        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
          Estoy disponible para nuevas oportunidades, colaboraciones y proyectos
          interesantes. ¡No dudes en escribirme!
        </p>

        {/* Botón de Email */}
        <a
          href="mailto:kealex.13@gmail.com"
          className="inline-flex items-center gap-3 px-10 py-5 bg-cyan-500 text-black font-semibold 
          rounded-full hover:bg-cyan-400 transition-all duration-300 hover:scale-105 shadow-lg"
        >
          <FaEnvelope className="text-2xl" />
          Envíame un email
        </a>
      </div>
    </section>
  );
}
