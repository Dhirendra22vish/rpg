export interface PhotoItem {
  url: string;
  caption: string;
}

export interface FunnyStat {
  label: string;
  value: string;
  percentage: number; // For progress bar animations
  icon: string;
}

export interface RoastItem {
  text: string;
  severity: 'mild' | 'spicy' | 'nuclear';
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  funnyOutcomes: string[]; // Outcomes for each option index
}

export interface GFConfig {
  name: string;
  complaints: { label: string; value: string; percentage: number }[];
  phraseTranslations: { original: string; translation: string; threatLevel: 'low' | 'medium' | 'critical' }[];
}

export const BIRTHDAY_CONFIG = {
  friendName: "Vivek", // Indian boy nickname
  birthDate: "July 14th", // Customize this!
  musicPath: "/Birthday Music #1.mp3", // Background birthday song
  videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-funny-cat-reaction-40618-large.mp4", // Put your friend's video link here!
  
  // Custom stats highlighting tall, thin, and shy traits
  stats: [
    { label: "Height Diagnostic", value: "Qutub Minar Edition (6'2\"+)", percentage: 98, icon: "🦒" },
    { label: "Shyness Quotient", value: "99.9% (Avoids eye contact with relatives)", percentage: 99, icon: "🫣" },
    { label: "Wind Resistance (Thinness)", value: "-500% (High risk in storms)", percentage: 2, icon: "🌬️" },
    { label: "Burger Addiction", value: "McD Aloo Tikki Specialist (12/week)", percentage: 98, icon: "🍔" },
    { label: "Papa ka Gussa (Fear of the Belt)", value: "150% (Always on guard)", percentage: 99, icon: "👡" },
    { label: "College Bunk Rate", value: "95% (Ghar se bolke bunk marta hai)", percentage: 95, icon: "🏫" }
  ] as FunnyStat[],

  // Funny meme photos with custom captions matching the uploaded files
  photos: [
    {
      url: "/images/friend1.jpg",
      caption: "Caught red-handed with that goofy face when someone says 'Treat mein double-patty Burger milega'. Absolute gold expression."
    },
    {
      url: "/images/friend2.jpg",
      caption: "Standing tall and thin, carrying a bag full of shyness and zero confidence. Standard backbencher pose."
    },
    {
      url: "/images/friend3.jpg",
      caption: "Swag level: 100%. Shyness level: 0% (only behind those heavy round glasses). Trying to look like a Bollywood hero."
    }
  ] as PhotoItem[],

  // Customized tall, thin, shy Indian boy roasts
  roasts: [
    { text: "Happy birthday! You are so skinny yet eat 3 burgers at once—scientific proof that a black hole exists inside this tall bamboo pole.", severity: "spicy" },
    { text: "Your shyness is so extreme, if a girl says 'Hello', your brain goes into automatic factory reset mode.", severity: "spicy" },
    { text: "Happy birthday! I bought you a heavy jacket so you don't blow away to another city when the ceiling fan is on speed 5.", severity: "mild" },
    { text: "You're so tall, pigeons use your head as a toll booth to check their GPS coordinates.", severity: "mild" },
    { text: "With that height and build, you are the only guy who can do a Naagin dance and look like a real bamboo stick shaking in the wind.", severity: "nuclear" },
    { text: "If we stand you in a crop field, the crows won't just run away—they'll think you're the new high-speed internet tower.", severity: "nuclear" },
    { text: "Your text response speed is slower than a government clerk, probably because you're too shy to press the send button.", severity: "spicy" },
    { text: "Happy Birthday! May you get a lifetime supply of burgers, and may some of that cheese actually go to your weight instead of your height!", severity: "mild" },
    { text: "Ghar se bol ke college nikalta hai, par raste mein hi burger stall pe bunk maar leta hai. Bunking levels are off the charts!", severity: "nuclear" }
  ] as RoastItem[],

  // Interactive Quiz with height/shyness context
  quiz: [
    {
      id: 1,
      question: "What is their reaction when Papa yells 'PADHAI KAB KAREGA?' (When will you study?)",
      options: [
        "Start studying immediately",
        "Pretend to be asleep",
        "Change the room silently",
        "Argue and face the fury"
      ],
      funnyOutcomes: [
        "Impossible. This option is not installed in their database.",
        "The classic defense mechanism. If you don't make eye contact, he can't ask about your semester results.",
        "Safe escape, but he will catch you near the tea stand anyway.",
        "Bold move. R.I.P. to a fallen soldier. Papa's lecture is longer than a 5-day Test match."
      ]
    },
    {
      id: 2,
      question: "What is their ultimate comfort food?",
      options: [
        "A healthy green salad",
        "Aloo Tikki Burger + Extra Cheese",
        "Double weight-gain protein shake",
        "Papa's favorite Lauki Sabzi"
      ],
      funnyOutcomes: [
        "Who are you kidding? They think 'salad' is a spelling mistake for 'samosa'.",
        "Correct! A double patty burger in one hand, scanning McDonald's coupons with the other, praying Papa doesn't see the bank transactions.",
        "They drink it once and expect to gain 5 kgs overnight. Still waiting.",
        "They would rather fast for a month than eat Lauki."
      ]
    },
    {
      id: 3,
      question: "What is their biggest daily hazard?",
      options: [
        "Bumping their head on the door frame",
        "Saying 'Hi' to a girl and sweating uncontrollably",
        "Ceiling fans spinning too close to their head",
        "All of the above"
      ],
      funnyOutcomes: [
        "A very real danger! Qutub Minar problems are no joke.",
        "The ultimate shyness boss fight. They would rather hide behind a pillar.",
        "Yes! One wrong stretch and it's a haircut from the fan blades.",
        "Ding ding ding! A tall, thin, shy legend who ducks under doors and blushes at walls."
      ]
    },
    {
      id: 4,
      question: "Where is Vivek most likely to be found during college hours?",
      options: [
        "In the front row taking lecture notes",
        "In the library studying silently",
        "Bunking college at a local burger stall",
        "Apologizing to the Principal for bunking"
      ],
      funnyOutcomes: [
        "Nice joke! Front row? Vivek is too tall, he would block the projector screen anyway.",
        "Library? Only if they started serving double-patty burgers inside.",
        "Bingo! Ghar se bolke nikalta hai aur seedha burger stall pe bunk marta hai.",
        "He is too shy to make eye contact, so he would rather jump the college wall."
      ]
    }
  ] as QuizQuestion[],

  // Girlfriend Corner Config (Pandit Customization)
  girlfriend: {
    name: "Namita",
    complaints: [
      { label: "Sanskari Index (No Garlic/Onion on Tuesdays)", value: "0.5% (Caught eating momos)", percentage: 1 },
      { label: "Pooja & Aarti Attendance", value: "99% Missed", percentage: 99 },
      { label: "Kundali Guna Matching", value: "5/36 Gunas (Astrological Failure)", percentage: 14 },
      { label: "Chai vs Gangajal Ratio", value: "Chai: 99.9% / Gangajal: 0.1%", percentage: 98 }
    ],
    phraseTranslations: [
      { original: "I'm fine.", translation: "The Shani Dasha on your relationship is currently at Peak. Start chanting Hanuman Chalisa immediately.", threatLevel: "critical" },
      { original: "Do whatever you want.", translation: "If you actually do it, your Kundali is officially blacklisted. No Pooja can save you.", threatLevel: "critical" },
      { original: "I don't want anything.", translation: "Get me French Fries & Paneer Momos (Satvik representation) immediately.", threatLevel: "medium" },
      { original: "Hmm.", translation: "Your planetary transit is terrible. Start writing a 500-word apology essay.", threatLevel: "medium" },
      { original: "Who is she?", translation: "Which planetary alignment made you talk to her? Prepare for a long lecture on Sanskar.", threatLevel: "critical" }
    ]
  } as GFConfig
};
