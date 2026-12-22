import { motion } from "framer-motion";
import heroImage from "../assets/hero/side_hero.jpg";

export default function HomeHero() {
  return (
    <section className="w-full max-w-4xl mx-auto px-6 md:px-10 py-10 md:py-16 flex flex-col gap-8 md:gap-10">
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="font-bold italic text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-snug text-alef-ink text-center"
      >
        Alef Research is building the foundations for humanity's utopian future beyond Earth
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
        className="w-full max-w-xl mx-auto rounded-2xl overflow-hidden shadow-lg shadow-black/20 border border-alef-gold/30"
      >
        <img
          src={heroImage}
          alt="Concept art of the outer structures on Alef Research's hollowed-asteroid cities"
          className="w-full h-auto object-cover"
          loading="eager"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="font-semibold italic text-alef-ink text-sm md:text-base leading-relaxed text-left space-y-4"
      >
        <p>
          We are the only company on Earth designing all the techno-social systems 
          to enable any humans from any Earthen society to get to the kosmos ( space ) safely 
          in mass numbers and then live in the kosmos in self-sufficient and 
          self-propelled kosmos-traveling hollowed-asteroid cities which are comfortable, beautiful, pan-human, 
          democratic, harmonious... without these humans, these kosmonauts, ever needing a single rupee.
        </p>
        <p>
          These kosmonauts will be liberated from the traditional thinking from their Earthen past... 
          the Earth which is now full of oppression, feudalism, capitalism, superstitions, class structures, 
          conflicts, disharmony, anti-natural'ness, extreme pollution and divisive tribalisms 
          including the invisible, artificial national borders 
          which in reality are not known to the winds, to the plants, to the cats,
          to music, to progressive ideas and cannot be seen from just 400 kilometers up 
          in the space stations in Earth orbit let alone from very very distant Pluto.
        </p>
        <p>
          {'\u2015'}{'\u2015'}{'\u2015'}{'\u273B'}{'\u2015'}{'\u2015'}{'\u2015'}
        </p>
        <p>
          To build towards a pan-human utopia in the kosmos, 
          requires social reconstruction and technological reconstruction among humanity.
          Toward this, Alef Research uses simple, radical techno-social ideas... 
          some ideas old, some ideas of others in the now and some our ideas.
        </p>
        <p>
          In some ways we are creating new sciences.
        </p>
        <p>
          {'\u2015'}{'\u2015'}{'\u2015'}{'\u273B'}{'\u2015'}{'\u2015'}{'\u2015'}
        </p>
        <p>
          Our radical techno ideas in design include not using electricity to run any machine, 
          like our wearable computer called Dune Buk which is largely driven by sound... 
          or simple and elegant old ideas like airship method to ascend and descend worlds on, 
          and this airship of ours we call Zarra-A... or using biological elements in our systems 
          like in our kosmos suit ( space suit ) called Zarra-L. Many such things.
        </p>
        <p>
          Our radical social systems for the kosmos include 
          the equality-based Worker Cooperative way to socially organize
          humans in the kosmos and forwarding of other natural values like
          abolishing feudalism, tax ( including money ), profit, class system,
          competition, tribalism, personal vehicles and the centralized factory system.
        </p>
      </motion.div>
    </section>
  );
}
