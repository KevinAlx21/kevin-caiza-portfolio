"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/90 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Nombre*/}
        <Link href="/" className="text-2xl font-bold text-white">
          Kevin Caiza
        </Link>
        {/* Botón hamburguesa */}
        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
        {/* Links desktop */}
        <div className="hidden md:flex gap-8 text-white">
          <Link href="#about" className="hover:text-cyan-400 transition">
            Sobre mí
          </Link>
          <Link href="#projects" className="hover:text-cyan-400 transition">
            Proyectos
          </Link>
          <Link href="#contact" className="hover:text-cyan-400 transition">
            Contacto
          </Link>
        </div>
      </div>
      {/* --- MENÚ MÓVIL (deslizable) --- */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-gray-900/95 backdrop-blur-md border-t border-gray-800 ${
          open ? "max-h-40 py-4" : "max-h-0 py-0"
        }`}
      >
        <div className="flex flex-col items-center gap-4 text-white">
          <Link
            href="#about"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition"
          >
            Sobre mí
          </Link>
          <Link
            href="#projects"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition"
          >
            Proyectos
          </Link>
          <Link
            href="#contact"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition"
          >
            Contacto
          </Link>
        </div>
      </div>
    </nav>
  );
}