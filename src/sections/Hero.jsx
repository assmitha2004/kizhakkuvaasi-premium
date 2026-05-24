import { motion } from "framer-motion";
import {
  FaSpotify,
  FaYoutube,
  FaInstagram,
  FaPlay,
} from "react-icons/fa";

import heroImage from "../assets/singer1.png";

function Hero() {
  return (
    <section
      id="home"
      className="
        relative
        min-h-screen
        bg-[#050505]
        overflow-x-hidden
        text-white
        flex
        items-center
        justify-center
        px-8
        pt-24
      "
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-black to-purple-500/10" />

      {/* GLOW */}
      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-orange-500/10 blur-[150px] rounded-full" />

      <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-purple-500/10 blur-[150px] rounded-full" />

      {/* STARS */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(18)].map((_, i) => (
          <span
            key={i}
            className="
              absolute
              w-[3px]
              h-[3px]
              bg-white/70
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

      {/* MAIN CONTAINER */}
      <div
        className="
          relative
          z-10
          max-w-[1400px]
          w-full
          mx-auto
          grid
          lg:grid-cols-[1.1fr_0.9fr]
          gap-10
          items-center
        "
      >
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="max-w-[620px]"
        >
          {/* TAG */}
          <div
            className="
              inline-flex
              items-center
              px-5
              py-2
              rounded-full
              border
              border-orange-400/20
              bg-orange-500/5
              text-orange-300
              text-sm
              mb-8
            "
          >
            ✦ Independent Tamil Artist
          </div>

          {/* TITLE */}
          <h1
            className="
              text-[58px]
              md:text-[78px]
              xl:text-[88px]
              font-black
              leading-[0.95]
              tracking-[-2px]
            "
          >
            KIZHAKKUVAASI
          </h1>

          {/* DESCRIPTION */}
          <p
            className="
              mt-8
              text-gray-300
              text-xl
              leading-relaxed
            "
          >
            A cinematic Tamil indie experience blending
            emotion, folk rhythm, poetry, and modern sound
            into unforgettable musical storytelling.
          </p>

          {/* BUTTONS */}
          <div className="flex gap-5 mt-10 flex-wrap">
            <button
              className="
                px-8
                py-4
                rounded-full
                bg-orange-500
                hover:bg-orange-600
                transition-all
                duration-300
                font-semibold
                flex
                items-center
                gap-3
                text-lg
                shadow-[0_0_30px_rgba(255,115,0,0.3)]
              "
            >
              <FaPlay />
              Listen Now
            </button>

            <button
              className="
                px-8
                py-4
                rounded-full
                border
                border-white/10
                bg-white/5
                hover:bg-white/10
                transition-all
                duration-300
                font-semibold
                text-lg
              "
            >
              Explore Journey
            </button>
          </div>

          {/* SOCIALS */}
          <div className="flex gap-6 mt-10 text-2xl text-gray-400">
            <FaSpotify className="hover:text-green-400 transition cursor-pointer" />

            <FaYoutube className="hover:text-red-500 transition cursor-pointer" />

            <FaInstagram className="hover:text-pink-400 transition cursor-pointer" />
          </div>

          {/* STATS */}
          <div className="flex gap-5 mt-14 flex-wrap">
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
                  px-8
                  py-6
                  backdrop-blur-xl
                  min-w-[170px]
                "
              >
                <h2 className="text-4xl font-black text-orange-400">
                  {num}
                </h2>

                <p className="text-gray-400 mt-2">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="
            relative
            flex
            justify-center
            items-center
            lg:ml-10
          "
        >
          {/* IMAGE GLOW */}
          <div className="absolute w-[500px] h-[500px] bg-purple-500/20 blur-[120px] rounded-full" />

          {/* IMAGE CARD */}
          <div
            className="
              relative
              rounded-[40px]
              overflow-hidden
              border
              border-white/10
              bg-white/5
              backdrop-blur-xl
              shadow-2xl
            "
          >
            <img
  src={heroImage}
  alt="artist"
  className="
    w-[360px]
    xl:w-[400px]
    h-[460px]
    xl:h-[520px]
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
              bottom-4
              -left-10
              bg-black/70
              border
              border-white/10
              backdrop-blur-xl
              rounded-3xl
              px-6
              py-5
              shadow-xl
            "
          >
            <p className="text-orange-400 font-bold text-lg">
              Tamil Indie Movement
            </p>

            <p className="text-gray-400 text-sm mt-1">
              Emotion • Culture • Soul
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;