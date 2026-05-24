import { motion } from "framer-motion";
import {
  FaSpotify,
  FaYoutube,
  FaInstagram,
  FaPlay,
  FaMusic,
} from "react-icons/fa";

import heroImage from "../assets/singer1.png";

function Hero() {
  return (
    <section
      id="home"
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-[#050505]
        text-white
        px-5
        sm:px-8
        lg:px-16
        pt-28
        pb-20
      "
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-black to-purple-500/10" />

      {/* GLOW */}
      <div className="hidden sm:block absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-orange-500/10 blur-[150px] rounded-full" />

      <div className="hidden sm:block absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-purple-500/10 blur-[150px] rounded-full" />

      {/* STARS */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <span
            key={i}
            className="
              absolute
              w-[3px]
              h-[3px]
              bg-white/60
              rounded-full
              animate-pulse
            "
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* FLOATING MUSIC ICONS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -25, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
            }}
            className="absolute text-white/10 hidden md:block"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              fontSize: `${20 + Math.random() * 40}px`,
            }}
          >
            <FaMusic />
          </motion.div>
        ))}
      </div>

      {/* MAIN CONTAINER */}
      <div className="relative z-10 max-w-7xl mx-auto">
        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-14
            items-center
          "
        >
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="max-w-2xl"
          >
            {/* TAG */}
            <div
              className="
                inline-flex
                items-center
                px-4
                py-2
                rounded-full
                border
                border-orange-400/20
                bg-orange-500/5
                text-orange-300
                text-xs
                sm:text-sm
                mb-6
              "
            >
              ✦ Independent Tamil Artist
            </div>

            {/* TITLE */}
            <h1
              className="
                font-black
                leading-[0.9]
                tracking-[-3px]
                text-5xl
                sm:text-6xl
                md:text-7xl
                lg:text-[90px]
              "
            >
              KIZHAKKUVAASI
            </h1>

            {/* DESCRIPTION */}
            <p
              className="
                mt-6
                text-gray-300
                text-base
                sm:text-lg
                md:text-xl
                leading-relaxed
                max-w-xl
              "
            >
              A cinematic Tamil indie experience blending
              emotion, folk rhythm, poetry, and modern sound
              into unforgettable musical storytelling.
            </p>

            {/* BUTTONS */}
            <div
              className="
                flex
                flex-col
                sm:flex-row
                gap-4
                mt-8
              "
            >
              <button
                className="
                  px-6
                  py-3
                  sm:px-8
                  sm:py-4
                  rounded-full
                  bg-orange-500
                  hover:bg-orange-600
                  transition-all
                  duration-300
                  font-semibold
                  flex
                  items-center
                  justify-center
                  gap-3
                  text-sm
                  sm:text-lg
                  shadow-[0_0_25px_rgba(255,115,0,0.3)]
                "
              >
                <FaPlay />
                Listen Now
              </button>

              <button
                className="
                  px-6
                  py-3
                  sm:px-8
                  sm:py-4
                  rounded-full
                  border
                  border-white/10
                  bg-white/5
                  hover:bg-white/10
                  transition-all
                  duration-300
                  font-semibold
                  text-sm
                  sm:text-lg
                "
              >
                Explore Journey
              </button>
            </div>

            {/* SOCIALS */}
            <div className="flex gap-5 mt-8 text-xl sm:text-2xl text-gray-400">
              <FaSpotify className="hover:text-green-400 transition cursor-pointer" />

              <FaYoutube className="hover:text-red-500 transition cursor-pointer" />

              <FaInstagram className="hover:text-pink-400 transition cursor-pointer" />
            </div>

            {/* STATS */}
            <div
              className="
                grid
                grid-cols-1
                sm:grid-cols-3
                gap-4
                mt-10
              "
            >
              {[
                ["1000+", "Live Shows"],
                ["1M+", "Streams"],
                ["50+", "Tracks"],
              ].map(([num, label]) => (
                <div
                  key={label}
                  className="
                    bg-white/5
                    border
                    border-white/10
                    rounded-3xl
                    px-6
                    py-5
                    backdrop-blur-xl
                  "
                >
                  <h2 className="text-3xl sm:text-4xl font-black text-orange-400">
                    {num}
                  </h2>

                  <p className="text-gray-400 mt-2 text-sm sm:text-base">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="
              relative
              flex
              justify-center
              lg:justify-end
            "
          >
            {/* IMAGE GLOW */}
            <div className="absolute w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-purple-500/20 blur-[120px] rounded-full" />

            {/* IMAGE CARD */}
            <div
              className="
                relative
                rounded-[35px]
                overflow-hidden
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                shadow-2xl
                w-full
                max-w-[320px]
                sm:max-w-[420px]
              "
            >
              <img
                src={heroImage}
                alt="artist"
                className="
                  w-full
                  h-[420px]
                  sm:h-[520px]
                  lg:h-[620px]
                  object-cover
                  object-top
                "
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            {/* FLOAT CARD */}
            <div
              className="
                absolute
                bottom-5
                left-[-10px]
                sm:left-[-30px]
                bg-black/70
                border
                border-white/10
                backdrop-blur-xl
                rounded-2xl
                px-4
                py-4
                shadow-xl
              "
            >
              <p className="text-orange-400 font-bold text-sm sm:text-lg">
                Tamil Indie Movement
              </p>

              <p className="text-gray-400 text-xs sm:text-sm mt-1">
                Emotion • Culture • Soul
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;