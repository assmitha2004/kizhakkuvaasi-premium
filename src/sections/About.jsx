import { motion } from "framer-motion";
import aboutImage from "../assets/singer2.jpeg";
function About() {
  return (
    <section
      id="about"
      className="
      relative
      py-32
      px-6
      bg-gradient-to-b
      from-[#09090B]
      via-[#111827]
      to-[#09090B]
      overflow-hidden
    "
    >
      {/* BACKGROUND GLOW */}
      <div
        className="
        absolute
        top-0
        left-0
        w-[400px]
        h-[400px]
        bg-orange-500/20
        blur-[120px]
        rounded-full
      "
      />

      <div
        className="
        absolute
        bottom-0
        right-0
        w-[400px]
        h-[400px]
        bg-purple-500/20
        blur-[120px]
        rounded-full
      "
      />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10">
        
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-orange-400 uppercase tracking-[5px] mb-4">
            About The Artist
          </p>

          <h2 className="text-5xl md:text-6xl font-black leading-tight">
            The Voice Rising
            <br />
            From The East
          </h2>

          <p className="text-gray-300 text-lg leading-relaxed mt-8">
            Kizhakkuvaasi is more than a name — it's a voice rooted in
            Tamil soul, emotion, and storytelling. Founded by
            Chanderan Chan, the journey blends folk rhythms, modern
            sounds, and poetic lyricism into a unique musical identity.
          </p>

          <p className="text-gray-400 leading-relaxed mt-6">
            From humble beginnings to becoming a recognized performer
            through Vijay TV’s Super Singer Season 9, Kizhakkuvaasi
            continues to create music that connects deeply with people
            through truth, culture, and emotion.
          </p>

          {/* ACHIEVEMENT CARDS */}
          <div className="grid grid-cols-2 gap-5 mt-10">
            {[
              ["1000+", "Live Shows"],
              ["Super Singer", "Featured Artist"],
              ["Tamil Indie", "Music Movement"],
              ["50+", "Original Tracks"],
            ].map(([title, subtitle]) => (
              <div
                key={title}
                className="
                backdrop-blur-xl
                bg-white/10
                border border-white/10
                rounded-3xl
                p-6
                hover:scale-105
                transition
                duration-300
              "
              >
                <h3 className="text-2xl font-black text-orange-400">
                  {title}
                </h3>

                <p className="text-gray-300 mt-2 text-sm">
                  {subtitle}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative flex justify-center"
        >
          {/* GLOW */}
          <div
            className="
            absolute
            w-[350px]
            h-[350px]
            bg-orange-500/30
            blur-[100px]
            rounded-full
          "
          />

          {/* IMAGE CARD */}
          <div
            className="
            relative
            backdrop-blur-xl
            bg-white/10
            border border-white/10
            rounded-[40px]
            overflow-hidden
            shadow-2xl
          "
          >
            <img
  src={aboutImage}
  alt="artist"
  className="
    w-[450px]
    h-[650px]
    object-cover
    object-[50%_10%]
  "
/>
          </div>

          {/* FLOATING CARD */}
          <div
            className="
            absolute
            bottom-10
            -left-10
            backdrop-blur-xl
            bg-black/40
            border border-white/10
            rounded-3xl
            p-5
          "
          >
            <p className="text-orange-400 font-bold">
              Independent Tamil Artist
            </p>

            <p className="text-gray-300 text-sm mt-1">
              Storytelling through music & emotion
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;