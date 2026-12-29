// @ts-nocheck
import Lottie from "lottie-react";
import "./hero.css";
import devAnimation from "../../animation/dev.json";
import { useRef } from "react";
import { motion } from "framer-motion";
import { FaFacebook } from "react-icons/fa";
import { SiWhatsapp } from "react-icons/si";
const Hero = () => {
  const lottieRef = useRef();

  return (
    <section className="hero flex">
      <div className="left-section  ">
        <div className="parent-avatar flex">
          <div className="flexx">
            <motion.img
              initial={{ transform: "scale(0)" }}
              animate={{ transform: "scale(1.1)" }}
              transition={{ damping: 6, type: "spring", stiffness: 100 }}
              src="/photo.png"
              className="avatar object-cover "
              alt="Fawzy Basuony"
            />
            <div className="icon-verified" aria-hidden="true"></div>
          </div>
          <div className="right-sectionn ">
            <Lottie
              lottieRef={lottieRef}
              onLoadedImages={() => {
                // @ts-ignore
                // https://lottiereact.com/
                lottieRef.current.setSpeed(0.5);
              }}
              animationData={devAnimation}
            />
          </div>
        </div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="title"
        >
          Full Stack Developer
        </motion.h1>

        <p className="sub-title">
          I’m Fawzy Basuony, a Full Stack Developer with 5 years of experience building scalable, high-performance web
          applications and multi-tenant SaaS platforms using React.js, Next.js, TypeScript, Node.js, NestJS, PostgreSQL
          (Prisma &amp; RLS), and MongoDB. Experienced in ERP systems, clinic management platforms, admin dashboards,
          e-learning apps, and AI-integrated solutions — focused on clean architecture, security, RESTful APIs, SEO, and
          responsive UI/UX.
        </p>

        <div className="all-icons flexx">
          <a
            className="icon"
            href="https://www.facebook.com/share/15h8N4N7pR/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <FaFacebook />
          </a>
          <a
            className="icon"
            href="https://wa.me/201060618915"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
          >
            <SiWhatsapp />
          </a>
          <a
            className="icon"
            href="https://github.com/Fawzybasuony?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <div className="icon icon-github"></div>
          </a>
          <a
            className="icon"
            href="https://www.linkedin.com/in/fawzy-basuony-0592b32a6/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <div className="icon icon-linkedin"></div>
          </a>
        </div>
      </div>
      {/*  
     <div className="right-section animation ">
        <Lottie
          lottieRef={lottieRef}
          onLoadedImages={() => {
            // @ts-ignore
            // https://lottiereact.com/
            lottieRef.current.setSpeed(0.5);
          }}
          animationData={devAnimation}
        />
      </div>  */}
    </section>
  );
};

export default Hero;
