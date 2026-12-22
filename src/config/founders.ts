// Founder data, per "Alef Research - Website text for final cut" (2026-07-23).
import sameerPhoto from "../assets/founders/sameer.jpeg";
import gajendranPhoto from "../assets/founders/gajendran.jpeg";
import siddharthPhoto from "../assets/founders/siddharth.jpeg";
import syedPhoto from "../assets/founders/syed.jpeg";
import mahmoudPhoto from "../assets/founders/mahmoud.png";

export interface Founder {
  name: string;
  role: string;
  photo: string;
  bio: string[];
}

export const founders: Founder[] = [
  {
    name: `Mohammed Sameer`,
    role: `General Coordinator`,
    photo: sameerPhoto,
    bio: [
      `Sameer started with computer science and progressed by writing a basic, microkernel OS in 2002 and then from December 2017 to January 2023, he was chief designer of a small group which was designing an open-source electronic microprocessor plus its complementing microkernel OS.`,
      `This processor+OS project is called Kosmos and is unique in some architectural ways. This project is defunct now but remains documented on the OpenCores website on this page [ opencores.org/projects/taar ].`,
      `But now Sameer is a general researcher with interests ranging from generation of energy to organization of society, like those general researchers of old like Hasan Ibn al-Haytham ( known as Alhazen to Europe ), Leonardo da Vinci and Jagadish Chandra Bose.`,
      `Sameer is a proud college dropout and his techno-social understandings derive much from Socialism.`
    ]
  },
  {
    name: `Syed`,
    role: `Projects Group Coordinator`,
    photo: syedPhoto,
    bio: [
      `Syed is a practical person but also philosophical. He was the first person Sameer approached when Sameer thought up the idea of a kosmos company ( space company ) in early 2023. But Syed's discussions with Sameer about kosmik travel go back to 2007, with the initial discussion done on Syed's terrace along with few other people.`,
      `Syed presently works on our Jaz mechanical power generator project, our kosmos ship projects, our robot cats projects and general techno-social ideations.`
    ]
  },
  {
    name: `Prof. Dr. Gajendran Chandran`,
    role: `Chief Advisor`,
    photo: gajendranPhoto,
    bio: [
      `Dr. Gajendran is a veteran aerospace scientist but his interests are many... from philosophy to nano tech to power generation and other fields in a nuanced and humanist way.`,
      `Dr. Gajendran has been an advisor to Sameer for years and brings a practised, practical and also system-level thinking to the organization not only about technology but the human aspect too.`
    ]
  },
  {
    name: `Prof. Dr. Siddharth Dabhade`,
    role: `Advisor`,
    photo: siddharthPhoto,
    bio: [
      `Dr. Siddharth has been a patient supporter of the organization since its establishment in early 2023. He joined our more little group when we didn't have this organization and our sole project was the Kosmos microprocessor+OS which remains documented on the OpenCores website at this page [ opencores.org/projects/taar ].`,
      `Presently, Dr. Siddharth has been an advisor in a system-level way.`
    ]
  },
  {
    name: `Mahmoud Hosny`,
    role: `Liasion Coordinator, Africa`,
    photo: mahmoudPhoto,
    bio: [
      `Mahmoud lives in Cairo and will manage liaison to the administrations and the masses in the vast region that is Africa. He is a decent, straight-talking person and patient including the time it took for the organization to come to this level.`
    ]
  }
];
