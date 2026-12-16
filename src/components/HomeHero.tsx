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
          to enable any humans from any Earthen society to be able to get to 
          the kosmos ( space ) safely in mass numbers and live in the kosmos in comfortable, 
          beautiful, democratic, self-sufficient and self-propelled kosmos-traveling cities, 
          without these humans, these kosmonauts, ever needing a single rupee.
        </p>
        <p>
          The kosmonauts who use our techno systems to travel to the kosmos and live in the kosmos 
          will live under the revolutionary slogan "Advance by Liberty, Equality, Fraternity" 
          which forms our company name Alef.
        </p>
        <p>
          These kosmonauts will be thus liberated from the traditional, needless thinking 
          from their Earthen past... the Earth which is now full of oppression, feudalism, capitalism, 
          superstitions, class structures, conflicts, disharmony, anti-natural'ness and 
          divisive tribalisms including the invisible, artificial national borders 
          which in reality are not known to the winds, to the plants, to the birds, to the cats,
          to music and cannot be seen from the space stations in Earth orbit let alone from Pluto.
        </p>
        <p>
          {'\u2015'}{'\u2015'}{'\u2015'}{'\u273B'}{'\u2015'}{'\u2015'}{'\u2015'}
        </p>
        <p>
          To build towards a pan-human utopia in the kosmos, Alef Research uses simple, radical techno-social ideas... 
          some ideas old, some ideas of others in the now and some our ideas.
        </p>
        <p>
          {'\u2015'}{'\u2015'}{'\u2015'}{'\u273B'}{'\u2015'}{'\u2015'}{'\u2015'}
        </p>
        <p>
          Our radical techno ideas in design include not using electricity to run any machine, 
          like our wearable computer called Dune Buk which is largely driven by sound... 
          or simple and elegant old ideas like airship method to ascend and descend worlds, 
          and this airship of ours we call Zarra-A... or using biological elements in our systems 
          like in our kosmos suit ( space suit ) called Zarli... or our Zarra-C asteroid cities 
          which are suitable asteroids reasonably hollowed out and converted into comfortable, 
          beautiful, self-sufficient and self-propelled underground human cities whose containing asteroids can travel 
          anywhere in the kosmos, whether towards the Sun or beyond Pluto.
        </p>
        <p>
          {'\u2015'}{'\u2015'}{'\u2015'}{'\u273B'}{'\u2015'}{'\u2015'}{'\u2015'}
        </p>
        <p>
          Our radical social systems for the kosmos include 
          the equality-based Worker Cooperative way to socially organize
          humans in the kosmos and forwarding of other natural values like
          abolishing feudalism, tax ( including money ), profit, class system,
          competition, tribalism and personal vehicles.
        </p>
        <p>
          {'\u2015'}{'\u2015'}{'\u2015'}{'\u273B'}{'\u2015'}{'\u2015'}{'\u2015'}
        </p>
        <p>
          Such radical and simple things are actually required for human settlement of the kosmos
          rather than the non-imaginative, impractical and anti-human traditional space industry of now 
          which cannot take more than three or four humans beyond the Moon, 
          and even these four humans traveling in idiotic, uncomfortable, unsafe Tall Rockets 
          and even these four humans divided by class system with a "Ship Commander" lording over the other three 
          and even these four humans traveling less for the purpose of being humble learners in the kosmos 
          and more as willing slaves towards building the now fashionable, stupid, feudalist, anti-natural 
          "Space economy" where monetary value is applied for natural kosmik objects like asteroids and 
          to other natural things like even breathing-air in space suits, so that five humans can become 
          "Space trillionaires" who keep billions of other humans in multi-generational slavery... LOL.
        </p>
        <p>
          {'\u2015'}{'\u2015'}{'\u2015'}{'\u273B'}{'\u2015'}{'\u2015'}{'\u2015'}
        </p>
        <p>
          Because our company's techno systems will be guided by socialist thinking and
          its associated respect for Nature, our techno systems will have simplified engineering, 
          gentleness, realness, beauty, circular production, bio-mimicry, biological innovation, 
          decentralized production and in this way will be producible 
          in massive numbers anywhere on Earth by Earthen national governments... 
          and later during humans living in the kosmos using our methods, 
          our techno systems will be producible in massive numbers anywhere in the kosmos.
        </p>
        <p>
          {'\u2015'}{'\u2015'}{'\u2015'}{'\u273B'}{'\u2015'}{'\u2015'}{'\u2015'}
        </p>
        <p>
          We Alef Research are a non-profit, very non-corporate company, 
          internally arranged as an equality-based Worker Cooperative and 
          we are looking for simple, humanist, intellectual and very ambitious 
          co-workers and investors who want to join us in building 
          humanity's necessary future as a unified human utopia spread across 
          the timeless and infinite kosmos.
        </p>
      </motion.div>
    </section>
  );
}
