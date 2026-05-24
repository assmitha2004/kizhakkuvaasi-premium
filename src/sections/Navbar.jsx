import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaMusic } from "react-icons/fa";

function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.5,
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        observer.unobserve(section);
      });
    };
  }, []);

  const navItems = [
    ["Home", "home"],
    ["About", "about"],
    ["Music", "music"],
    ["Videos", "videos"],
    ["Gallery", "gallery"],
    ["Shows", "shows"],
    ["Contact", "contact"],
  ];

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="
        fixed
        top-0
        left-0
        w-full
        z-50
      "
    >
      {/* NAVBAR CONTAINER */}
      <div
        className="
          flex
          items-center
          justify-between
          px-10
          lg:px-20
          py-5
          bg-black/75
          backdrop-blur-xl
          border-b
          border-white/5
        "
      >
        {/* LOGO */}
        <motion.h1
          whileHover={{ scale: 1.03 }}
          className="
            text-3xl
            lg:text-4xl
            font-black
            tracking-[-2px]
            text-white
            cursor-pointer
          "
        >
          Kizhakkuvaasi
        </motion.h1>

        {/* NAV LINKS */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={`
                relative
                text-[17px]
                font-semibold
                transition-all
                duration-300
                ${
                  activeSection === id
                    ? "text-white"
                    : "text-gray-400 hover:text-white"
                }
              `}
            >
              {label}

              {/* ACTIVE LINE */}
              {activeSection === id && (
                <motion.div
                  layoutId="active-navbar"
                  className="
                    absolute
                    left-0
                    -bottom-2
                    h-[3px]
                    w-full
                    rounded-full
                    bg-gradient-to-r
                    from-orange-400
                    to-orange-500
                  "
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                />
              )}
            </a>
          ))}
        </div>

        {/* MUSIC BUTTON */}
        <motion.div
          animate={{
            y: [0, -6, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          whileHover={{
            scale: 1.08,
          }}
          className="
            relative
            flex
            items-center
            justify-center
            w-14
            h-14
            rounded-2xl
            bg-gradient-to-br
            from-orange-500/20
            to-purple-500/20
            border
            border-white/10
            backdrop-blur-xl
            shadow-[0_0_35px_rgba(255,115,0,0.18)]
            cursor-pointer
            overflow-hidden
          "
        >
          {/* GLOW */}
          <div
            className="
              absolute
              inset-0
              bg-orange-500/10
              blur-2xl
            "
          />

          <FaMusic className="relative z-10 text-orange-400 text-xl" />
        </motion.div>
      </div>
    </motion.nav>
  );
}

export default Navbar;