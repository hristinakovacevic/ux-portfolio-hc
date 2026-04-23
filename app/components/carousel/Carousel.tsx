import Link from "next/link";
import { projects } from "./projects";
import Image from "next/image";

export const Carousel = () => {
  return (
    /* 1. Popravljen gap i dodata responzivnost */
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
      {projects.map((project, i) => (
        <div key={i} className="group relative flex flex-col space-y-4">
          {/* 2. Kontejner za sliku sa efektima */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm shadow-xl transition-all duration-500 hover:shadow-2xl hover:border-white/20">
            <Link href={project.href} className="block w-full h-full">
              <Image
                src={project.src}
                alt={project.name}
                fill /* Koristimo fill umesto fiksnih dimenzija za bolju responzivnost */
                className="transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay koji se pojavljuje na hover */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Link>
          </div>

          {/* 3. Tech Stack (Tagovi) */}
          <div className="flex flex-wrap gap-2 px-1">
            {project.tech.length > 0 &&
              project.tech.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 text-[10px] uppercase tracking-widest font-medium bg-white/5 border border-white/10 text-white/60 rounded-full backdrop-blur-md"
                >
                  {skill}
                </span>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
};
