import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800 py-10 text-center">
      <div className="max-w-5xl mx-auto px-6 flex flex-col items-center gap-6">

        {/* Redes */}
        <div className="flex gap-6 text-3xl text-gray-400">
          <a
            href="https://github.com"
            target="_blank"
            className="hover:text-cyan-400 transition duration-300 hover:scale-110"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            className="hover:text-cyan-400 transition duration-300 hover:scale-110"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://twitter.com"
            target="_blank"
            className="hover:text-cyan-400 transition duration-300 hover:scale-110"
          >
            <FaTwitter />
          </a>
        </div>

        {/* Línea divisoria */}
        <div className="w-full h-px bg-gray-800" />

        {/* Copyright */}
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Kevin Caiza — Hecho con Next.js, React y Tailwind 
        </p>
      </div>
    </footer>
  );
}
