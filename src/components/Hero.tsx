import Image from 'next/image';

export default function Hero() {
  return (
   <section
  id="home"
  className="min-h-screen flex flex-col justify-center bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 relative"
>
  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(120,119,198,0.15),transparent_70%)] pointer-events-none" />

  <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
      
      {/* Texto */}
      <div className="order-1 text-center lg:text-left space-y-6 sm:space-y-8">
        <p className="text-base sm:text-lg md:text-xl text-cyan-400 font-medium tracking-wide">
          ¡Hola! Mi nombre es
        </p>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
          <span className="block text-white">Kevin Alexander</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500">
            Caiza Andrade
          </span>
        </h1>

        <div className="text-lg sm:text-xl md:text-2xl text-gray-300">
          <span className="block font-semibold text-cyan-400">
            Desarrollador Full Stack
          </span>
          <span className="block text-base sm:text-lg text-gray-400 mt-1">
            Next.js • React • TypeScript • Node.js
          </span>
        </div>
      </div>

      {/* Foto */}
      <div className="order-2 flex justify-center">
        <Image
          src="/perfil.jpg"
          alt="Kevin Alexander Caiza Andrade"
          width={380}
          height={380}
          className="rounded-full border-4 border-slate-800 shadow-2xl object-cover w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[380px] lg:h-[380px]"
          priority
        />
      </div>

      {/* Botones */}
      <div className="order-3 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start lg:col-span-2 pt-4 lg:pt-2">
        <a
          href="#projects"
          className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-semibold rounded-full transition-all duration-300 shadow-lg"
        >
          Ver proyectos
        </a>
        <a
          href="#contact"
          className="px-8 py-4 border-2 border-cyan-500/70 hover:border-cyan-400 text-cyan-400 hover:bg-cyan-500/10 font-medium rounded-full transition-all duration-300"
        >
          Contactarme
        </a>
      </div>

    </div>
  </div>
</section>

  );
}
