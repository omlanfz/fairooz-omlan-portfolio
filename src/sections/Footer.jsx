import { mySocials } from "../constants";
import { Mail, Linkedin, Github, Twitter, Phone } from "lucide-react";
const Footer = () => {
  return (
    <section className="flex flex-wrap items-center justify-between gap-5 pb-3 text-sm text-neutral-400 c-space">
      <div className="mb-4 bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full" />
      <div className="flex gap-2">
        <p>Terms & Conditions</p>
        <p>|</p>
        <p>Privacy Policy</p>
      </div>
      {/* <div className="flex gap-3">
        {mySocials.map((social, index) => (
          <a href={social.href} key={index}>
            <img src={social.icon} className="w-5 h-5" alt={social.name} />
          </a>
        ))}
      </div> */}

      {/* <div className="flex gap-3">
        <a
          href="mailto:youremail@example.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/gmail.svg"
            className="w-5 h-5 invert"
            alt="Email"
          />
        </a>
        <a
          href="https://www.linkedin.com/in/yourprofile"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/linkedin.svg"
            className="w-5 h-5 invert"
            alt="LinkedIn"
          />
        </a>
        <a
          href="https://github.com/yourusername"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/github.svg"
            className="w-5 h-5 invert"
            alt="GitHub"
          />
        </a>
        <a
          href="https://www.kaggle.com/yourprofile"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/kaggle.svg"
            className="w-5 h-5 invert"
            alt="Kaggle"
          />
        </a>
        <a
          href="https://twitter.com/yourhandle"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/x.svg"
            className="w-5 h-5 invert"
            alt="Twitter/X"
          />
        </a>
      </div> */}

      <div className="flex gap-6">
        {/* Email */}
        <a
          href="mailto:fz.omlan@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Mail className="w-6 h-6 text-white transition-transform duration-300 hover:scale-110 hover:text-[#EA4335] hover:drop-shadow-[0_0_8px_#EA4335]" />
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/fz-omlan"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Linkedin className="w-6 h-6 text-white transition-transform duration-300 hover:scale-110 hover:text-[#0A66C2] hover:drop-shadow-[0_0_8px_#0A66C2]" />
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/omlanfz"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github className="w-6 h-6 text-white transition-transform duration-300 hover:scale-110 hover:text-[#A020F0] hover:drop-shadow-[0_0_8px_#A020F0]" />
        </a>

        {/* WhatsApp */}
        <a
          href="https://wa.me/8801774878252"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Phone className="w-6 h-6 text-white transition-transform duration-300 hover:scale-110 hover:text-[#25D366] hover:drop-shadow-[0_0_8px_#25D366]" />
        </a>

        {/* Twitter/X */}
        {/* <a
          href="https://x.com/yourhandle"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="X (formerly Twitter)"
          title="X (formerly Twitter)"
        >
          <svg
            className="w-6 h-6 text-white transition-transform duration-300 hover:scale-110 hover:text-[#00FFFF] hover:drop-shadow-[0_0_8px_#00FFFF]"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M6 6L18 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a> */}
      </div>

      <p>© 2025 Fairooz Omlan. All rights reserved.</p>
    </section>
  );
};

export default Footer;
