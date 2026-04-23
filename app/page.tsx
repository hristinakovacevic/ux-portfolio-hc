import { TiSocialLinkedin } from "react-icons/ti";
import { FiGithub } from "react-icons/fi";
import { BiLogoGmail } from "react-icons/bi";
import Image from "next/image";
import { Carousel } from "./components/carousel/Carousel";

export default function Home() {
  return (
    <div className="flex flex-col  items-center justify-center main__container ">
      <main className=" flex-grow grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-7xl mx-auto px-8 md:px-16 py-20 ">
        <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left gap-6">
          <Image src="/avatar.png" width={100} height={100} alt="avatar" />
          <div className="space-y-4">
            <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-white ">
              Hristina Cirovic
            </h1>
          </div>

          <p className="max-w-md text-lg leading-8 text-white">
            Frontend developer | UI/UX designer
          </p>
          <p className="max-w-md text-white/90 leading-relaxed">
            Hello! I am a frontend developer with strong passion for UX design.
            With a background in web technologies and attentive eye for
            user-centered design, I strive to create engaging and intuitive
            digital experience.
          </p>
          <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
            <a
              className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] "
              href="https://www.linkedin.com/in/hristina-%C4%87irovi%C4%87-016baab1/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <TiSocialLinkedin size={24} />
            </a>
            <a
              className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] "
              href="https://github.com/hristinakovacevic?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiGithub size={24} />
            </a>
            <a
              className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] "
              href="https://mail.google.com/mail/?view=cm&fs=1&to=hristinacirovic@gmail.com"
              rel="noopener noreferrer"
            >
              <BiLogoGmail size={24} />
            </a>
          </div>
        </div>
        <div className="lg:col-span-7 w-full flex justify-center lg:justify-end">
          <div className="w-full max-w-2xl">
            <Carousel />
          </div>
        </div>
      </main>

      <footer className="font-noto text-xs text-center">
        © 2024 Hristina Cirovic. Designed & Built with passion and accessibility
        in mind.
      </footer>
    </div>
  );
}
