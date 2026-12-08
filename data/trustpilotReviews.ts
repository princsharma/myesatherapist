export type ReviewSource = "trustpilot" | "consumeraffairs";

export interface CustomerReview {
  id: number;
  source: ReviewSource;
  name: string;
  location: string;
  quote: string;
  date: string;
  rating: number;
}

export type TrustpilotReview = CustomerReview;

export const TRUSTPILOT_REVIEWS: CustomerReview[] = [
  {
    id: 1,
    source: "trustpilot",
    name: "Laura Peterson",
    location: "US",
    date: "Aug 20, 2026",
    rating: 5,
    quote: "“Quick consultation, professional licensed therapist, and my landlord accepted the letter immediately.”",
  },
  {
    id: 2,
    source: "trustpilot",
    name: "Charles Allen",
    location: "US",
    date: "Aug 18, 2026",
    rating: 5,
    quote: "“Everything was pretty simple and easy to understand. Had a good experience overall.”",
  },
  {
    id: 3,
    source: "trustpilot",
    name: "Harry willians",
    location: "US",
    date: "Aug 17, 2026",
    rating: 5,
    quote:
      "“The whole experience was pretty smooth and straightforward. Communication was clear, and everything was handled without any unnecessary hassle. Overall, I had a good experience.”",
  },
  {
    id: 4,
    source: "trustpilot",
    name: "Martin Charles",
    location: "US",
    date: "Aug 17, 2026",
    rating: 5,
    quote:
      "“Professional service that makes getting an ESA letter completely hassle-free, the virtual evaluation is seamless, and customer support makes property manager verifications completely stress-free.”",
  },
  {
    id: 5,
    source: "trustpilot",
    name: "Ethan",
    location: "US",
    date: "Aug 12, 2026",
    rating: 5,
    quote: "“I communicated with Leslie! Amazing experience! Very understanding and clear throughout the process!”",
  },
  {
    id: 6,
    source: "trustpilot",
    name: "Grace Duncan",
    location: "US",
    date: "Jun 9, 2026",
    rating: 5,
    quote: "“Got my esa letter had some complications on double charged but was able to fix it immediately”",
  },
  {
    id: 7,
    source: "trustpilot",
    name: "Safiya",
    location: "US",
    date: "Nov 25, 2026",
    rating: 5,
    quote:
      "“5 stars for Nadeim. My initial experience wasn’t the best due to technical issues on their side. The Dr hadn’t called me or reached out. The following day, I received a call from Nadeim from their customer support who was super friendly and accommodating. He was able to help me to get issues resolved and kept true to his word on calling me back. He deserves a raise.”",
  },
  {
    id: 8,
    source: "trustpilot",
    name: "Angela",
    location: "US",
    date: "Apr 21, 2026",
    rating: 5,
    quote:
      "“Robert was very helpful and understanding. Made me feel heard and got me approved to have my cat with me very quickly. Thank you!”",
  },
  {
    id: 9,
    source: "trustpilot",
    name: "Heather battey",
    location: "US",
    date: "Apr 16, 2026",
    rating: 5,
    quote:
      "“What I liked most was that it felt genuine. It did not seem like one of those services that just pushes things through. It felt like they actually care about doing things the right way. Overall, I am really glad I chose them. If you are feeling unsure or overwhelmed about the process, this is a good place to start.”",
  },
  {
    id: 10,
    source: "trustpilot",
    name: "Arge",
    location: "US",
    date: "May 2, 2026",
    rating: 5,
    quote:
      "“Same day appointment by phone with the specialist and the letter was sent to my email later that day. My new apartment complex verified all the info to be correct and accepted my request to provide a reasonable accommodation and waive all pet fees. Only thing is I paid for a card but it was never provided.”",
  },
  {
    id: 11,
    source: "trustpilot",
    name: "Jenevy Barrios",
    location: "US",
    date: "Feb 14, 2026",
    rating: 5,
    quote:
      "“They helped me get my ESA Letter so fast when I needed it and I appreciate there time and effort of doing it so fast with me when I needed it urgently.”",
  },
  {
    id: 12,
    source: "trustpilot",
    name: "Patrick Blessinger",
    location: "US",
    date: "Jan 26, 2026",
    rating: 5,
    quote: "“The people at My ESA Therapist are fantastic! They are caring, professional, and very helpful.”",
  },
];

export const CONSUMERAFFAIRS_REVIEWS: CustomerReview[] = [
  {
    id: 101,
    source: "consumeraffairs",
    name: "Tracey",
    location: "Jacksonville, FL",
    date: "Sept. 14, 2026",
    rating: 5,
    quote:
      "“I was pretty unsure about the whole ESA letter process at first, especially with so much conflicting information online. The consultation was straightforward, and I appreciated that everything was explained clearly without making unrealistic promises. The process felt professional and easy to understand from start to finish.”",
  },
  {
    id: 102,
    source: "consumeraffairs",
    name: "Edward",
    location: "Vernon Rockville, CT",
    date: "Aug. 26, 2026",
    rating: 4,
    quote:
      "“I had a smooth experience with My ESA Therapist. The evaluation was comfortable, and I was able to openly explain how my pet supports me emotionally. Everything was clearly explained, and the ESA Letter process was straightforward. I appreciated how professional and respectful the whole experience felt.”",
  },
  {
    id: 103,
    source: "consumeraffairs",
    name: "Bryan",
    location: "Plymouth, MA",
    date: "Aug. 24, 2026",
    rating: 5,
    quote:
      "“I had a really good experience with My ESA Therapist. The evaluation was straightforward, and I felt comfortable discussing my situation with the therapist. Everything was explained clearly, and I never felt rushed or pressured. The whole process was simple and professional, which made things much easier for me.”",
  },
  {
    id: 104,
    source: "consumeraffairs",
    name: "Kerry",
    location: "Decatur, IL",
    date: "Aug. 19, 2026",
    rating: 5,
    quote:
      "“I had a pretty straightforward experience with an ESA evaluation. The process was explained clearly, and I was able to speak with a mental health professional and ask questions before moving forward. I appreciated that there weren’t unrealistic promises or pressure. Overall, everything felt professional and easier than I expected.”",
  },
  {
    id: 105,
    source: "consumeraffairs",
    name: "Jimmy",
    location: "Newport, PA",
    date: "July 14, 2026",
    rating: 5,
    quote:
      "“I was a bit unsure of what to expect, I was really nervous about the process of getting an ESA letter, but the therapist I dealt with was incredibly kind and helpful. The whole thing was sorted out quickly and without hassle.”",
  },
  {
    id: 106,
    source: "consumeraffairs",
    name: "Mario",
    location: "Saint Cloud, MN",
    date: "Sept. 21, 2026",
    rating: 5,
    quote:
      "“I checked that the therapist was licensed before starting. The appointment was easy to schedule, and the whole process was pretty straightforward.”",
  },
  {
    id: 107,
    source: "consumeraffairs",
    name: "Julian",
    location: "College Park, MD",
    date: "Nov. 24, 2026",
    rating: 5,
    quote:
      "“I had a good experience with My ESA Therapist. The process was straightforward, and I appreciated how everything was handled. I was able to complete my evaluation and receive my ESA letter after the consultation. I'm happy with the overall experience and glad I chose them. Would definitely recommend checking them out.”",
  },
  {
    id: 108,
    source: "consumeraffairs",
    name: "Derrick",
    location: "Union, NE",
    date: "Dec. 7, 2026",
    rating: 5,
    quote:
      "“The entire process was simple and convenient. I appreciated the clear communication, reasonable pricing, and the option to complete the consultation online without having to travel anywhere.”",
  },
  {
    id: 109,
    source: "consumeraffairs",
    name: "Patrick",
    location: "Orlando, FL",
    date: "Oct. 9, 2026",
    rating: 5,
    quote:
      "“I contacted My ESA Therapist when I needed to look into ESA documentation for my housing situation. The appointment was easy to arrange, and I liked that I could speak with a licensed professional from home. The instructions were clear, and I knew what steps to take after the consultation. It was a convenient way to get an evaluation.”",
  },
  {
    id: 110,
    source: "consumeraffairs",
    name: "James",
    location: "Dallas, TX",
    date: "Oct. 7, 2026",
    rating: 5,
    quote:
      "“I was pleasantly surprised by how straightforward the experience was with My ESA Therapist. The appointment was easy to schedule, and the conversation with the licensed mental health professional felt comfortable. I got clear information about the evaluation and knew what to expect throughout the process.”",
  },
  {
    id: 111,
    source: "consumeraffairs",
    name: "David",
    location: "Oklahoma City, OK",
    date: "Sept. 22, 2026",
    rating: 5,
    quote:
      "“I completed the evaluation and received my ESA letter after the process was finished. Everything was explained clearly, and there were no unnecessary steps.”",
  },
  {
    id: 112,
    source: "consumeraffairs",
    name: "Steve",
    location: "Des Moines, IA",
    date: "Oct. 8, 2026",
    rating: 5,
    quote:
      "“I wasn’t sure what to expect from an online ESA evaluation, so I had quite a few doubts before booking. The appointment turned out to be more comfortable than I expected. I got to explain my situation, ask my questions, and speak with a licensed mental health professional. I’m glad I decided to go through with it.”",
  },
];

export const ALL_REVIEWS: CustomerReview[] = TRUSTPILOT_REVIEWS.flatMap((t, i) =>
  CONSUMERAFFAIRS_REVIEWS[i] ? [t, CONSUMERAFFAIRS_REVIEWS[i]] : [t],
);
