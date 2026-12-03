import type { IconName } from "./types";

/** Sayings he left with people — every line is quoted from a tribute. */
export const SAYINGS: { q: string; tr?: string; by: string }[] = [
  { q:"Read your Psalms and pray. As long as you have God on your side, you will be fine.", by:"Remembered by his wife, Mrs. Agnes Abiodun Idowu" },
  { q:"Lo gbe ìwé ẹ.", tr:"Go and pick up your books.", by:"Remembered by his granddaughter, Rachel — words now passed down a third generation" },
  { q:"Let’s understand ourselves, we are one family.", by:"Remembered by the New-Dawn Community Association" },
  { q:"Emi nikan lo ni oooo.", by:"Remembered by his daughter, Adenike Idowu" },
  { q:"You people should help each other. You have to always stick out for each other.", by:"Remembered by his daughter, Tolu Idowu" }
];

/** A Life of Purpose — details drawn only from the content and tributes. */
export const JOURNEY: { when: string; title: string; text: string; src: string; last?: boolean }[] = [
  { when:"30 October 1943", title:"Born in Iperu Remo", text:"Born to Pa. Josiah Idowu of Iperu Remo, Ogun State — a journey shaped by determination, curiosity and a commitment to excellence.", src:"Life & Memories" },
  { when:"1960", title:"Muslim High School, Sabo, Shagamu", text:"A senior student remembered as an epitome of peace — never seen in an argument, in the classroom or the dormitory. A lifelong friendship began here.", src:"As remembered by Mr. Olatunji Olusanya" },
  { when:"The United Kingdom", title:"The pursuit of knowledge", text:"His pursuit of knowledge took him to the United Kingdom, where he furthered his education — in Brixton, among friends from home.", src:"Life & Memories · Mr. Olatunji Olusanya" },
  { when:"A distinguished career", title:"Engineer, MNSE", text:"He contributed his expertise to established organisations, including the Nigerian Telecommunications Authority (NTA) and the Federal Airports Authority of Nigeria (FAAN), approaching his work with diligence, integrity and a strong sense of responsibility.", src:"Life & Memories" },
  { when:"Father & husband", title:"Building a family on education", text:"The school runs in his Peugeot 504. School fees before new clothes. Evenings of politics and history. Trips to Iperu and grandpa Idowu’s house at 33, Falolu Road.", src:"As remembered by his wife and children" },
  { when:"Becontree-Dagenham, London", title:"A faithful church member", text:"A member of one of the Men’s Societies and the Evangelism Team — always punctual, never in a hurry to leave, with a special love for children.", src:"As remembered by Mrs. Olabisi" },
  { when:"Home to Nigeria", title:"Light for New-Dawn", text:"1st Vice Chairman of the New-Dawn Community Association and Chairman of its Electricity Committee — counting houses street by street, fixing faults at dawn, so that a community could have light.", src:"As remembered by the New-Dawn Community Association" },
  { when:"30 September 2026", title:"Called home to rest", text:"He completed his assignment on earth. His earthly journey has ended — his legacy continues.", src:"Forever loved · Forever remembered", last:true }
];

/** The Values He Lived By — definitions from the content, echoes from tributes. */
export const VALUES: { name: string; icon: IconName; def: string; echo: string; by: string }[] = [
  { name:"Integrity", icon:"shield", def:"Remaining true to one’s principles and doing what is right, even when no one is watching.",
    echo:"One of your most remarkable qualities was your courage to stand by the truth, regardless of whose feelings it might hurt.", by:"Pst. Oboh Festus" },
  { name:"Education", icon:"cap", def:"Recognising knowledge as a powerful tool for personal growth, independence and opportunity.",
    echo:"He would rather pay school fees than spend money buying them new clothes.", by:"Mrs. Agnes Abiodun Idowu, his wife" },
  { name:"Service", icon:"hand", def:"Using one’s knowledge, abilities and resources to contribute meaningfully to society.",
    echo:"He never sought position for power. He sought position for service.", by:"New-Dawn Community Association" },
  { name:"Family", icon:"family", def:"Nurturing, supporting and encouraging loved ones to become the best versions of themselves.",
    echo:"We will continue to remember you as a father who invested all to take care of your family and especially your children.", by:"Pastor & Mrs Adebajo" },
  { name:"Humility", icon:"leaf", def:"Living with dignity and treating others with respect, regardless of their circumstances.",
    echo:"He listened more than he spoke, and when he did speak, his words were always measured, kind, and wise.", by:"Engr. Ajasa ’Biodun" }
];

/** The little things — each one taken from a tribute. */
export const THINGS: { icon: IconName; label: string; title: string; text: string; by: string }[] = [
  { icon:"car",   label:"The school run", title:"The Peugeot 504", text:"Taking us to school in your Peugeot 504 and listening to various of your favourite songs.", by:"Dr. Gbenga Idowu" },
  { icon:"cup",   label:"Comfort", title:"A hot cup of tea", text:"I hope the angels welcomed you with a hot cup of tea and all your favourite songs.", by:"Damilola Idowu" },
  { icon:"music", label:"His music", title:"King Sunny Ade, Jim Reeves, Ebenezer Obey", text:"All your favourite songs, from King Sunny Ade to Jim Reeves to Ebenezer Obey.", by:"Damilola Idowu" },
  { icon:"pot",   label:"In the kitchen", title:"Moi moi & semo", text:"He was the one who taught me how to make moi moi and semo. His moi moi recipe became our family recipe.", by:"Mrs. Agnes Abiodun Idowu" },
  { icon:"book",  label:"Faith", title:"The Psalms", text:"By encouraging me to read the Psalms you always found ways to bring me closer to God.", by:"Rachel, granddaughter" },
  { icon:"home",  label:"Iperu", title:"33, Falolu Road", text:"I remember the trips to Iperu and staying at grandpa Idowu’s house at 33, Falolu Road.", by:"Dr. Gbenga Idowu" },
  { icon:"chat",  label:"Evenings", title:"Politics, history & everything in between", text:"Our evenings filled with conversations about politics, history and everything in between.", by:"Damilola Idowu" },
  { icon:"plane", label:"England", title:"The very first class", text:"That memorable day when you took 22-year-old me to my very first class in England.", by:"Damilola Idowu" },
  { icon:"bolt",  label:"Before dawn", title:"5:30am, at the transformer", text:"He came to my house to wake me up as early as 5:30am to inform me that he wanted to fix faults in the transformers.", by:"Mr. Najomo Roland" },
  { icon:"ring",  label:"A wedding", title:"Happy moments", text:"I am grateful for the happy moments you gave me during my wedding ceremony.", by:"Oluwabusayomi Abolarin (née Idowu)" },
  { icon:"heart", label:"A name", title:"“Daddy Tolu”", text:"Daddy Tolu (as we always called him). A well principled man. Firm, yet kind.", by:"Pastor & Mrs Adebajo" },
  { icon:"people",label:"Brotherhood", title:"Counsel and jokes", text:"Valuable counsel about life, business and marriage… and the jokes we do share together anytime we meet.", by:"Engr. Runsewe Olalekan Joseph" },
  { icon:"cap",   label:"Education", title:"My upbringing, my future", text:"You were a man who cherished education and understood its importance. A loving, caring father who never joked with my upbringing, my future or my well-being.", by:"Adenike Idowu" },
  { icon:"compass",label:"Safe space", title:"Culture, science & philosophy", text:"You were my listening ear when life was a bit chaotic, my moral compass when I needed guidance. You taught me so much about culture, science and philosophy.", by:"Tolu Idowu" },
  { icon:"family",label:"Sacrifice", title:"His own comfort aside", text:"You ensured your family had a better future by making so many sacrifices, sometimes putting your own comfort and needs aside to make us grow and have better opportunities in life.", by:"Gbolahan Idowu" }
];

/** Moments in Time. To replace a placeholder: put the photo in /public/images and set `src`, remove `placeholder`.
 *  Set `whole: true` for wide group photos so nobody is cropped out of the tall card. */
export const MOMENTS: { src: string; chapter: string; cap: string; pos?: string; filter?: string; placeholder?: boolean; whole?: boolean }[] = [
  { src: "/images/portrait-fila.jpg", chapter: "Portrait", cap: "Engr. Samuel Abiodun Idowu, MNSE", pos: "50% 25%" },
  { src: "/images/young.jpg", chapter: "Younger days", cap: "A young man of quiet strength", pos: "50% 30%" },
  { src: "/images/bench.jpg", chapter: "Studies · United Kingdom", cap: "A quiet moment in the park", pos: "55% 40%" },
  { src: "/images/desk.jpg", chapter: "Career · Engineering", cap: "At work, with diligence and integrity", pos: "40% 30%" },
  { src: "/images/cream-shirt-walking.jpg", chapter: "Out and about", cap: "Walking with companions", pos: "60% 30%" },
  { src: "/images/family-together.jpg", chapter: "Family", cap: "At home, surrounded by family", whole: true },
  { src: "/images/family-portrait.jpg", chapter: "Family", cap: "A family portrait", whole: true },
  { src: "/images/new-dawn-community.jpg", chapter: "Community · New-Dawn", cap: "With members of the New-Dawn community", whole: true },
];
