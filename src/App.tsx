import { useCallback, useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { HelmetProvider, Helmet } from "react-helmet-async";
import { SmoothScrollProvider } from "@/providers/SmoothScrollProvider";
import { SkipToContent } from "@/components/layout/SkipToContent";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { ScrollProgressButton } from "@/components/layout/ScrollProgressButton";
import { ChapterRail } from "@/components/layout/ChapterRail";
import { CursorGlow } from "@/components/layout/CursorGlow";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { About } from "@/components/sections/About";
import { WhatIDo } from "@/components/sections/WhatIDo";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { ProfessionalCertifications } from "@/components/sections/ProfessionalCertifications";
import { Publications } from "@/components/sections/Publications";
import { AdditionalCertifications } from "@/components/sections/AdditionalCertifications";
import { Contact } from "@/components/sections/Contact";
import { LoadingScreen } from "@/components/common/LoadingScreen";

export default function App() {
  // Always play the CK -> Karthikeyan C intro loader on page load / refresh
  const [showLoader, setShowLoader] = useState(true);

  const isLoaded = !showLoader;

  useEffect(() => {
    if (!isLoaded) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isLoaded]);

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false);
  }, []);

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Karthikeyan C",
    jobTitle: "Full Stack Developer & Data Analyst",
    url: "https://karthikeyan-c.vercel.app/",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "SNS College of Engineering",
    },
    knowsAbout: [
      "Full Stack Web Development",
      "Data Analytics",
      "SQL",
      "Python",
      "React.js",
      "Node.js",
      "Express.js",
      "FastAPI",
      "DuckDB",
      "MySQL",
      "MongoDB",
      "Microsoft Excel",
      "Power BI",
    ],
  };

  const handleAssetContextMenu = (event: React.MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest("img, .document-viewer")) {
      event.preventDefault();
    }
  };

  return (
    <SmoothScrollProvider>
      <HelmetProvider>
        <Helmet>
          <title>Karthikeyan C | Full Stack Developer &amp; Data Analyst</title>
          <meta
            name="description"
            content="Explore Karthikeyan C's portfolio featuring full-stack web development, SQL, Python, data analytics, interactive dashboards, and real-world software projects."
          />
          <meta name="robots" content="index, follow" />
          <link rel="canonical" href="https://karthikeyan-c.vercel.app/" />
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://karthikeyan-c.vercel.app/" />
          <meta
            property="og:title"
            content="Karthikeyan C | Full Stack Developer & Data Analyst"
          />
          <meta
            property="og:description"
            content="Explore Karthikeyan C's portfolio featuring full-stack web development, SQL, Python, data analytics, interactive dashboards, and real-world software projects."
          />
          <meta name="twitter:card" content="summary" />
          <meta
            name="twitter:title"
            content="Karthikeyan C | Full Stack Developer & Data Analyst"
          />
          <meta
            name="twitter:description"
            content="Explore Karthikeyan C's portfolio featuring full-stack web development, SQL, Python, data analytics, interactive dashboards, and real-world software projects."
          />

          <script type="application/ld+json">
            {JSON.stringify(personSchema)}
          </script>
        </Helmet>

        <AnimatePresence>
          {showLoader && <LoadingScreen onComplete={handleLoaderComplete} />}
        </AnimatePresence>

        <div
          className="min-h-screen bg-[#050505] text-[#F8F8F8] antialiased font-sans overflow-x-clip"
          onContextMenu={handleAssetContextMenu}
        >
          <SkipToContent />
          <ScrollProgress />
          <ScrollProgressButton />
          <ChapterRail />
          <CursorGlow />
          <Navbar isLoaded={isLoaded} />

          <main id="main-content" className="outline-none overflow-x-clip">
            <Hero isLoaded={isLoaded} />
            <TechMarquee />
            <About />
            <WhatIDo />
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <ProfessionalCertifications />
            <Publications />
            <AdditionalCertifications />
            <Contact />
          </main>

          <Footer />
        </div>
      </HelmetProvider>
    </SmoothScrollProvider>
  );
}
