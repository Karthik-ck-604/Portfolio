import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { Menu, X, Download, ArrowUpRight } from "lucide-react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollCollapse } from "@/hooks/useScrollCollapse";
import { Button } from "@/components/common/Button";
import { cn } from "@/lib/utils";
import { scrollToSection } from "@/lib/scrollToSection";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/socials";
import { useSmoothScroll } from "@/context/SmoothScrollContext";

const logoImg = "/assets/logo.png";

interface NavbarProps {
  isLoaded?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ isLoaded = true }) => {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const { lenis } = useSmoothScroll();

  const sectionIds = [
    "hero",
    "about",
    "skills",
    "projects",
    "experience",
    "education",
    "contact",
  ];
  const activeSection = useActiveSection(sectionIds);
  const githubUrl = socialLinks.find((link) => link.name === "GitHub")?.url;

  const {
    isScrolled,
    isHovered,
    handleMouseEnter,
    handleMouseLeave,
    handleFocus,
    handleBlur,
  } = useScrollCollapse(80, 40);

  const navLinks = [
    { label: "Home", id: "hero" },
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Experience", id: "experience" },
    { label: "Education", id: "education" },
    { label: "Contact", id: "contact" },
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "unset";
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = "unset";
      lenis?.start();
    };
  }, [isOpen, lenis]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    lenis?.start();
    setIsOpen(false);
    scrollToSection(id);
  };

  const isMobileViewport =
    typeof window !== "undefined" && window.innerWidth < 1024;

  const isDesktopCollapsed =
    isScrolled && !(isHovered && !isMobileViewport);
  const desktopState = !isLoaded
    ? "hidden"
    : !isScrolled
    ? "top"
    : isHovered && !isMobileViewport
    ? "expandedPill"
    : "collapsed";

  const containerVariants = {
    hidden: {
      y: -100,
      opacity: 0,
      borderTopColor: "rgba(255, 255, 255, 0)",
      borderBottomColor: "rgba(255, 255, 255, 0)",
      borderLeftColor: "rgba(255, 255, 255, 0)",
      borderRightColor: "rgba(255, 255, 255, 0)",
    },
    top: {
      y: 0,
      opacity: 1,
      width: "100%",
      maxWidth: "100%",
      borderRadius: "0px",
      paddingLeft: "28px",
      paddingRight: "28px",
      paddingTop: "14px",
      paddingBottom: "14px",
      backgroundColor: "rgba(5, 5, 5, 0.72)",
      backdropFilter: "blur(12px) saturate(140%)",
      WebkitBackdropFilter: "blur(12px) saturate(140%)",
      borderTopColor: "rgba(255, 255, 255, 0)",
      borderBottomColor: "rgba(42, 42, 42, 0.65)",
      borderLeftColor: "rgba(255, 255, 255, 0)",
      borderRightColor: "rgba(255, 255, 255, 0)",
      boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
    },
    collapsed: {
      y: 12,
      opacity: 1,
      width: "176px",
      maxWidth: "184px",
      borderRadius: "9999px",
      paddingLeft: "12px",
      paddingRight: "12px",
      paddingTop: "6px",
      paddingBottom: "6px",
      backgroundColor: "rgba(15, 15, 15, 0.86)",
      backdropFilter: "blur(14px) saturate(150%)",
      WebkitBackdropFilter: "blur(14px) saturate(150%)",
      borderTopColor: "rgba(42, 42, 42, 0.9)",
      borderBottomColor: "rgba(42, 42, 42, 0.9)",
      borderLeftColor: "rgba(42, 42, 42, 0.9)",
      borderRightColor: "rgba(42, 42, 42, 0.9)",
      boxShadow: "0 8px 28px rgba(0, 0, 0, 0.55)",
    },
    expandedPill: {
      y: 12,
      opacity: 1,
      width: "94%",
      maxWidth: "1120px",
      borderRadius: "9999px",
      paddingLeft: "22px",
      paddingRight: "22px",
      paddingTop: "8px",
      paddingBottom: "8px",
      backgroundColor: "rgba(15, 15, 15, 0.92)",
      backdropFilter: "blur(14px) saturate(150%)",
      WebkitBackdropFilter: "blur(14px) saturate(150%)",
      borderTopColor: "rgba(220, 38, 38, 0.4)",
      borderBottomColor: "rgba(220, 38, 38, 0.4)",
      borderLeftColor: "rgba(220, 38, 38, 0.4)",
      borderRightColor: "rgba(220, 38, 38, 0.4)",
      boxShadow:
        "0 8px 32px rgba(0, 0, 0, 0.55), 0 0 18px rgba(220, 38, 38, 0.16)",
    },
  };

  const containerTransition = {
    type: "spring" as const,
    stiffness: 260,
    damping: 30,
    backgroundColor: { type: "tween" as const, duration: 0.3, ease: "easeInOut" },
    backdropFilter: { type: "tween" as const, duration: 0.3, ease: "easeInOut" },
    borderTopColor: { type: "tween" as const, duration: 0.3, ease: "easeInOut" },
    borderBottomColor: { type: "tween" as const, duration: 0.3, ease: "easeInOut" },
    borderLeftColor: { type: "tween" as const, duration: 0.3, ease: "easeInOut" },
    borderRightColor: { type: "tween" as const, duration: 0.3, ease: "easeInOut" },
    boxShadow: { type: "tween" as const, duration: 0.3, ease: "easeInOut" },
  };

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none w-full">
        <motion.header
          ref={headerRef}
          layout
          variants={containerVariants}
          initial="hidden"
          animate={desktopState}
          transition={containerTransition}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onFocus={handleFocus}
          onBlur={handleBlur}
          tabIndex={isScrolled ? 0 : undefined}
          className={cn(
            "relative flex items-center justify-between border border-solid border-transparent pointer-events-auto transition-colors focus:outline-none",
            !isScrolled ? "w-full max-w-full" : "top-0"
          )}
        >
          {/* Brand: Logo Monogram only */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, "hero")}
            data-cursor="pointer"
            className="flex items-center shrink-0 outline-none focus-visible:ring-1 focus-visible:ring-[#DC2626] rounded-md p-1 group"
            aria-label="Karthikeyan C Portfolio Home"
          >
            <img
              src={logoImg}
              alt="CK Logo"
              draggable={false}
              className={cn(
                "object-contain transition-transform duration-200 group-hover:scale-105",
                isDesktopCollapsed ? "w-8 h-8" : "w-9 h-9"
              )}
            />
          </a>

          {/* Desktop Links */}
          <AnimatePresence mode="wait">
            {(!isScrolled || isHovered) && (
              <motion.nav
                key="desktop-links"
                initial={{ opacity: 0, scale: 0.94, width: 0 }}
                animate={{ opacity: 1, scale: 1, width: "auto" }}
                exit={{ opacity: 0, scale: 0.94, width: 0 }}
                transition={{ duration: 0.24, ease: "easeInOut" }}
                className="hidden lg:flex items-center gap-1 xl:gap-3 overflow-hidden whitespace-nowrap"
                aria-label="Main Navigation"
              >
                <LayoutGroup id="navUnderline">
                  {navLinks.map((link) => {
                    const isActive = activeSection === link.id;
                    return (
                      <motion.a
                        layout
                        key={link.id}
                        href={`#${link.id}`}
                        onClick={(e) => handleLinkClick(e, link.id)}
                        data-cursor="pointer"
                        className={cn(
                          "relative text-xs xl:text-sm font-medium tracking-wide font-sans outline-none py-1.5 px-2.5 transition-colors focus-visible:ring-1 focus-visible:ring-[#DC2626] rounded-md",
                          isActive
                            ? "text-[#EF4444]"
                            : "text-[#A8A8A8] hover:text-[#F8F8F8]"
                        )}
                      >
                        {link.label}
                        {isActive && (
                          <motion.span
                            layoutId="activeUnderline"
                            className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#DC2626] rounded-full"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 30,
                            }}
                          />
                        )}
                      </motion.a>
                    );
                  })}
                </LayoutGroup>
              </motion.nav>
            )}
          </AnimatePresence>

          {/* Desktop Actions: Resume + GitHub */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {!isDesktopCollapsed && (
              <Button
                href={profile.resumeUrl}
                download="Karthikeyan_C_Resume.pdf"
                variant="secondary"
                size="sm"
                magnetic={false}
                icon={<Download className="w-3.5 h-3.5" />}
                iconPosition="left"
                ariaLabel="Download Resume PDF"
                className="h-9 min-h-9 px-3.5 text-xs"
              >
                Resume
              </Button>
            )}
            {githubUrl && (
              <Button
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="sm"
                magnetic={false}
                icon={<ArrowUpRight className="w-3.5 h-3.5" />}
                ariaLabel="Visit GitHub profile"
                className={cn(
                  "transition-all duration-200",
                  isDesktopCollapsed
                    ? "h-8 min-h-8 px-3 text-xs rounded-full"
                    : "h-9 min-h-9 px-4 text-xs"
                )}
              >
                GitHub
              </Button>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            data-cursor="pointer"
            className="flex lg:hidden items-center justify-center min-w-[44px] min-h-[44px] w-11 h-11 text-[#F8F8F8] hover:text-[#EF4444] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] rounded-lg z-50"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={isOpen ? "close-icon" : "menu-icon"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {isOpen ? (
                  <X className="w-6 h-6 text-[#F8F8F8]" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </motion.div>
            </AnimatePresence>
          </button>
        </motion.header>
      </div>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "100dvh", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 top-0 left-0 w-screen h-screen h-[100dvh] bg-[#050505]/95 backdrop-blur-2xl z-40 flex flex-col justify-between px-6 sm:px-10 pt-24 pb-10 lg:hidden overflow-y-auto"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
          >
            <nav
              className="flex flex-col gap-2.5 my-auto max-w-lg mx-auto w-full"
              aria-label="Mobile Links"
            >
              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.a
                    key={link.id}
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{
                      delay: 0.08 + idx * 0.04,
                      duration: 0.25,
                      ease: "easeOut",
                    }}
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    data-cursor="pointer"
                    className={cn(
                      "text-xl sm:text-2xl font-bold tracking-tight font-heading py-2.5 px-4 rounded-xl outline-none transition-all flex items-center justify-between min-h-[48px] focus-visible:ring-2 focus-visible:ring-[#DC2626]",
                      isActive
                        ? "bg-[rgba(220,38,38,0.14)] text-[#EF4444] border border-[#DC2626]/30"
                        : "text-[#A8A8A8] hover:text-[#F8F8F8] hover:bg-[#161616]"
                    )}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
                    )}
                  </motion.a>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ delay: 0.35, duration: 0.25 }}
              className="mt-6 pt-5 border-t border-[#2A2A2A] max-w-lg mx-auto w-full grid grid-cols-2 gap-3"
            >
              <Button
                href={profile.resumeUrl}
                download="Karthikeyan_C_Resume.pdf"
                variant="secondary"
                className="w-full min-h-[44px]"
                icon={<Download className="w-4 h-4" />}
                iconPosition="left"
                ariaLabel="Download Resume PDF"
              >
                Resume
              </Button>
              {githubUrl && (
                <Button
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  className="w-full min-h-[44px]"
                  icon={<ArrowUpRight className="w-4 h-4" />}
                  ariaLabel="Visit GitHub profile"
                >
                  GitHub
                </Button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
