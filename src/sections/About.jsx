import { useRef } from "react";
import Card from "../components/Card";
import { Globe } from "../components/globe";
import CopyEmailButton from "../components/CopyEmailButton";
import { Frameworks } from "../components/Frameworks";
import { motion } from "motion/react";

// Resume Button Component
const DownloadResumeButton = () => {
  return (
    <motion.a
      href="/my_resume.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 px-6 py-3 text-sm text-center font-extralight text-white transition-colors duration-200 border border-purple-500 rounded-full group hover:bg-purple-500 hover:text-white"
      whileHover={{ y: -5 }}
      whileTap={{ scale: 1.05 }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5 transition-transform duration-200 group-hover:scale-110"
      >
        <path
          fillRule="evenodd"
          d="M12 2.25a.75.75 0 0 1 .75.75v11.69l3.22-3.22a.75.75 0 1 1 1.06 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 1 1 1.06-1.06l3.22 3.22V3a.75.75 0 0 1 .75-.75Zm-9 13.5a.75.75 0 0 1 .75.75v2.25a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5v-2.25a.75.75 0 0 1 1.5 0v2.25a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3v-2.25a.75.75 0 0 1 .75-.75Z"
          clipRule="evenodd"
        />
      </svg>
      <span>Download Resume</span>
    </motion.a>
  );
};

const About = () => {
  const grid2Container = useRef();
  return (
    <section className="c-space section-spacing" id="about">
      <h2 className="text-heading">About Me</h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12 pb-10 md:pb-0">
        {/* --- GRID 1: PROFILE SECTION --- */}
        {/* FIX: 'xl:h-full' ensures iPad Pro (which is < xl usually) uses 'h-fit' */}
        <div className="col-span-1 md:col-span-3 grid-default-color grid-1 min-h-[500px] md:h-full xl:h-full !p-0">
          <div className="flex flex-col xl:flex-row items-center h-full gap-6 p-4 sm:p-6">
            {/* --- MOBILE & TABLET IMAGE (Hidden on Desktop XL+) --- */}
            {/* Visible on Phone, iPad Air, AND iPad Pro */}
            <div className="xl:hidden relative w-60 h-60 sm:w-60 sm:h-60 shrink-0 group">
              <div className="absolute -inset-2 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full opacity-20 blur-lg animate-pulse-slow"></div>
              <img
                src="/assets/profile.jpg"
                alt="Fairooz Omlan"
                className="w-full h-full object-cover rounded-full border-4 border-white/10 relative z-10 shadow-2xl"
              />
            </div>

            {/* --- DESKTOP IMAGE (Visible only on Large Screens XL+) --- */}
            {/* Visible on Laptops/Desktops > 1280px */}
            <div className="hidden xl:block relative w-4/7 h-full shrink-0 group">
              <div className="absolute -inset-2 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-2xl opacity-20 blur-lg animate-pulse-slow"></div>
              <img
                src="/assets/profile2.jpg"
                alt="Fairooz Omlan"
                className="w-full h-full object-cover rounded-2xl border-4 border-white/10 relative z-10 shadow-2xl"
              />
            </div>

            {/* --- TEXT CONTENT --- */}
            <div className="flex-1 flex flex-col justify-center items-center xl:items-start text-center xl:text-left gap-5 w-full">
              <div>
                <p className="headtext text-2xl sm:text-3xl font-semibold text-white">
                  Hi, I'm Fairooz Omlan
                </p>
                <p className="subtext mt-3 text-sm sm:text-base leading-relaxed text-gray-300">
                  Over the last 4 years, I honed my expertise in Machine
                  Intelligence and Full-stack engineering.
                </p>
              </div>

              <div className="w-full flex justify-center xl:justify-start">
                <DownloadResumeButton />
              </div>
            </div>
          </div>
        </div>
        {/* -------------------------------- */}

        {/* Grid 2: Floating Cards */}
        <div className="grid-default-color grid-2">
          <div
            ref={grid2Container}
            className="flex items-center justify-center w-full h-full"
          >
            <p className="flex items-end text-5xl text-gray-500 font-bold opacity-30">
              CODE.
            </p>

            <Card
              style={{ rotate: "-30deg", top: "60%", left: "45%" }}
              text="NLP"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "90deg", bottom: "30%", left: "70%" }}
              text="Algorithms"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-45deg", top: "55%", left: "0%" }}
              text="Cloud"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "20deg", top: "10%", left: "38%" }}
              text="Gen AI"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "30deg", top: "70%", left: "70%" }}
              image="assets/logos/python.svg"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-45deg", top: "70%", left: "25%" }}
              image="assets/logos/tensorflow.png"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-45deg", top: "5%", left: "10%" }}
              image="assets/logos/react.svg"
              containerRef={grid2Container}
            />
          </div>
        </div>

        {/* Grid 3: Timezone */}
        <div className="grid-black-color grid-3">
          <div className="z-10 w-[50%]">
            <p className="headtext">Time Zone</p>
            <p className="subtext">
              Based in Dhaka, open to remote work worldwide.
            </p>
          </div>
          <figure className="absolute left-[30%] top-[10%]">
            <Globe />
          </figure>
        </div>

        {/* Grid 4: Contact */}
        <div className="grid-special-color grid-4">
          <div className="flex flex-col items-center justify-center gap-4 size-full">
            <p className="text-center headtext">Start a project together?</p>
            <CopyEmailButton />
          </div>
        </div>

        {/* Grid 5: Tech Stack */}
        <div className="grid-default-color grid-5">
          <div className="z-10 w-[60%]">
            <p className="headText">Tech Stack</p>
            <p className="subtext">
              I specialize in applied AI and modern tech stacks, combining
              neural networks, predictive modeling, and advanced web platforms.
            </p>
          </div>
          <div className="absolute inset-y-0 md:inset-y-9 w-full h-full start-[65%] xl:start-[45%] md:scale-125 xl:scale-180">
            <Frameworks />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
