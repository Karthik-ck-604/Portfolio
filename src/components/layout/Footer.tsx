import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { scrollToSection } from "@/lib/scrollToSection";
import { contactDetails } from "@/data/socials";

const logoImg = "/assets/logo.png";

export const Footer: React.FC = () => {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    scrollToSection(id);
  };

  const footerLinks = [
    { label: "Home", id: "hero" },
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Experience", id: "experience" },
    { label: "Education", id: "education" },
    { label: "Contact", id: "contact" },
  ];

  const socials = [
    {
      label: "GitHub",
      href: "https://github.com/Karthik-ck-604",
      icon: <Github className="w-4 h-4" />,
      ariaLabel: "GitHub Profile",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/karthikeyan-cfsd",
      icon: <Linkedin className="w-4 h-4" />,
      ariaLabel: "LinkedIn Profile",
    },
    {
      label: "Email",
      href: `mailto:${contactDetails.email}`,
      icon: <Mail className="w-4 h-4" />,
      ariaLabel: "Send Email",
    },
  ];

  return (
    <footer className="relative bg-[#050505] border-t border-[#2A2A2A] w-full overflow-hidden">
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#DC2626]/40 to-transparent" />

      <div className="container-shell px-4 sm:px-6 md:px-12 lg:px-16 pt-12 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1: Identity */}
          <div className="flex flex-col items-center md:items-start gap-3.5">
            <a
              href="#hero"
              onClick={(e) => handleLinkClick(e, "hero")}
              data-cursor="pointer"
              className="group flex items-center gap-2.5 outline-none focus-visible:ring-1 focus-visible:ring-[#EF4444] rounded-md p-1 -ml-1"
              aria-label="Scroll to top"
            >
              <img
                src={logoImg}
                alt="KC Logo"
                draggable={false}
                className="w-8 h-8 object-contain transition-transform duration-200 group-hover:scale-105"
              />
              <span className="font-heading font-bold text-lg text-[#F8F8F8]">
                KC<span className="text-[#DC2626]">.</span>
              </span>
            </a>

            <div className="flex flex-col items-center md:items-start gap-1">
              <span className="text-[#F8F8F8] font-semibold text-sm tracking-wide">
                Karthikeyan C.
              </span>
              <span className="text-[#EF4444] text-xs font-mono tracking-wider uppercase">
                Full Stack Developer | Data Analyst
              </span>
            </div>

            <p className="text-[#A8A8A8] text-xs leading-relaxed font-sans text-center md:text-left max-w-[260px]">
              Building Applications. Analyzing Data. Delivering Solutions.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="flex flex-col items-center md:items-start gap-3.5">
            <h3 className="text-[#F8F8F8] text-xs font-semibold tracking-[0.2em] uppercase font-mono">
              Navigation
            </h3>
            <nav
              aria-label="Footer Navigation"
              className="grid grid-cols-2 gap-x-8 gap-y-2 w-full max-w-[260px]"
            >
              {footerLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  data-cursor="pointer"
                  className="group flex items-center gap-1.5 text-[#A8A8A8] hover:text-[#F8F8F8] transition-colors duration-200 outline-none focus-visible:text-[#EF4444] text-xs font-medium"
                >
                  <span className="w-1 h-1 rounded-full bg-[#DC2626]/50 group-hover:bg-[#EF4444] transition-colors shrink-0" />
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3: Connect */}
          <div className="flex flex-col items-center md:items-start gap-3.5">
            <h3 className="text-[#F8F8F8] text-xs font-semibold tracking-[0.2em] uppercase font-mono">
              Connect
            </h3>
            <p className="text-[#A8A8A8] text-xs leading-relaxed font-sans text-center md:text-left">
              Open to Full Stack Developer and Data Analyst opportunities.
            </p>

            <div className="flex flex-col gap-2.5 w-full items-center md:items-start">
              {socials.map(({ label, href, icon, ariaLabel }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  aria-label={ariaLabel}
                  data-cursor="pointer"
                  className="group flex items-center gap-3 w-fit outline-none focus-visible:ring-1 focus-visible:ring-[#EF4444] rounded-md"
                >
                  <span className="w-8 h-8 flex items-center justify-center border border-[#2A2A2A] rounded-lg text-[#A8A8A8] group-hover:text-[#EF4444] group-hover:border-[#DC2626] group-hover:bg-[#DC2626]/10 transition-all duration-200">
                    {icon}
                  </span>
                  <span className="text-[#A8A8A8] group-hover:text-[#F8F8F8] text-xs font-medium transition-colors duration-200">
                    {label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#2A2A2A] container-shell px-4 sm:px-6 md:px-12 lg:px-16 py-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="text-[#A8A8A8] text-xs font-sans">
            &copy; {new Date().getFullYear()} Karthikeyan C. All Rights Reserved.
          </p>
          <p className="text-[#A8A8A8]/80 text-xs font-sans">
            Designed with curiosity. Built with purpose.
          </p>
        </div>
      </div>
    </footer>
  );
};
