export type VideoTestimonial = {
  id: number;
  slug: string;
  name: string;
  rating: number;
  /** The client's own words. Leave out when there is no transcript; the summary is shown instead. */
  quote?: string;
  date: string;
  isoDate: string;
  videoId: string;
  thumbnail: string;
  youtubeTitle: string;
  youtubeSummary: string;
};

const STORIES: VideoTestimonial[] = [
  {
    "id": 1,
    "slug": "sherry-h",
    "name": "Sherry H",
    "rating": 5,
    "quote": "“My ESA Therapist connected me with a licensed mental health expert who evaluated me and approved my ESA letter and trust me, it was more than just a letter.”",
    "date": "January 28, 2026",
    "isoDate": "2026-01-28",
    "videoId": "5sBiyUaGksg",
    "thumbnail": "https://img.youtube.com/vi/5sBiyUaGksg/oardefault.jpg",
    "youtubeTitle": "Real Experience With My ESA Therapist | Client Review",
    "youtubeSummary": "Getting approved for housing with an emotional support animal can feel overwhelming but it doesn’t have to be. In this video, a real client shares their experience using My ESA Therapist, from the online evaluation to receiving a legitimate ESA letter from a licensed mental health professional."
  },
  {
    "id": 2,
    "slug": "marianne-c",
    "name": "Marianne C",
    "rating": 5,
    "quote": "“All thanks to My ESA Therapist, a telehealth platform that connected me with a mental health professional for an ESA evaluation.”",
    "date": "January 31, 2026",
    "isoDate": "2026-01-31",
    "videoId": "vTCV7ft0C9s",
    "thumbnail": "https://img.youtube.com/vi/vTCV7ft0C9s/maxresdefault.jpg",
    "youtubeTitle": "ESA Letter Review from Marianne C",
    "youtubeSummary": "With so many fake ESA letters online, it’s easy to feel confused and overwhelmed. In this real customer review, one of our clients shares their experience navigating the difference between fake ESA letters and a legitimate emotional support animal evaluation."
  },
  {
    "id": 3,
    "slug": "tetiana-t",
    "name": "Tetiana T",
    "rating": 5,
    "quote": "“I received my ESA recommendation through My ESA Therapist, a secure telehealth platform that connects you with licensed mental health experts. The process was simple, smooth, and fully compliant with federal guidelines.”",
    "date": "February 03, 2026",
    "isoDate": "2026-02-03",
    "videoId": "AniVHEkqaCk",
    "thumbnail": "https://img.youtube.com/vi/AniVHEkqaCk/oardefault.jpg",
    "youtubeTitle": "Tetiana's ESA Letter Review | My ESA Therapist Made the Process Easy",
    "youtubeSummary": "Tetiana shares her experience getting an ESA letter through My ESA Therapist and how it changed her life with her emotional support animal. My ESA Therapist connects individuals with U.S. licensed mental health professionals for legitimate ESA evaluations conducted through secure, HIPAA-compliant telehealth. Unlike other providers, they prioritize clinical integrity meaning not everyone qualifies, and recommendations are based solely on clinical judgment."
  },
  {
    "id": 4,
    "slug": "weslynne",
    "name": "Weslynne",
    "rating": 5,
    "quote": "“Finding a trustworthy place to get my ESA evaluation was really important to me. I wanted to make sure I was doing everything the right way. That’s when I found My ESA Therapist.”",
    "date": "February 23, 2026",
    "isoDate": "2026-02-23",
    "videoId": "FzcTbPNUUNM",
    "thumbnail": "https://img.youtube.com/vi/FzcTbPNUUNM/oardefault.jpg",
    "youtubeTitle": "Weslynne’s Experience with My ESA Therapist.",
    "youtubeSummary": "In this video, Weslynne shares her experience getting an ESA letter through My ESA Therapist."
  },
  {
    "id": 5,
    "slug": "tiffanier",
    "name": "Tiffanier",
    "rating": 5,
    "quote": "“when I submitted the documentation to my landlord, it was verified and accepted instantly without any issues, which honestly gave me so much relief.”",
    "date": "February 26, 2026",
    "isoDate": "2026-02-26",
    "videoId": "E1jQU196Amo",
    "thumbnail": "https://img.youtube.com/vi/E1jQU196Amo/oardefault.jpg",
    "youtubeTitle": "ESA Letter Review from Tiffanier | Real Client Experience",
    "youtubeSummary": "In this video, Tiffanier shares her experience getting an ESA letter through My ESA Therapist."
  },
  {
    "id": 6,
    "slug": "heather-b",
    "name": "Heather B",
    "rating": 5,
    "quote": "“I was connected with a licensed mental health professional who truly listened to me and guided me through the ESA evaluation. I’m really grateful for the support I received. Thank you, My ESA Therapist.”",
    "date": "February 24, 2026",
    "isoDate": "2026-02-24",
    "videoId": "rxXFfiX0M4c",
    "thumbnail": "https://img.youtube.com/vi/rxXFfiX0M4c/oardefault.jpg",
    "youtubeTitle": "ESA Letter Review from Heather B | Real Client Experience",
    "youtubeSummary": "In this video, Heather B shares her experience getting an ESA letter through My ESA Therapist."
  },
  {
    "id": 7,
    "slug": "jonathan",
    "name": "Jonathan",
    "rating": 5,
    "quote": "“I received a legitimate letter that was approved by my landlord in no time. Myla gets to stay with me, and that means everything.\nDon’t risk. Do it right. Do it with My ESA Therapist.”",
    "date": "February 27, 2026",
    "isoDate": "2026-02-27",
    "videoId": "-w4R3O-oF-4",
    "thumbnail": "https://img.youtube.com/vi/-w4R3O-oF-4/oardefault.jpg",
    "youtubeTitle": "Jonathan shared his ESA letter experience with My ESA Therapist",
    "youtubeSummary": "In this video, Jonathan shares his experience getting an ESA letter through My ESA Therapist."
  },
  {
    "id": 8,
    "slug": "megan-g",
    "name": "Megan G",
    "rating": 5,
    "quote": "“My ESA Therapist connected me with a licensed provider who evaluated me properly. Everything was so smooth and genuine. I am glad I chose My ESA Therapist. I’d genuinely recommend them to everyone.”",
    "date": "March 10, 2026",
    "isoDate": "2026-03-10",
    "videoId": "0gL8FyERXa4",
    "thumbnail": "https://img.youtube.com/vi/0gL8FyERXa4/oardefault.jpg",
    "youtubeTitle": "Megan shared her ESA letter experience with My ESA Therapist.",
    "youtubeSummary": "In this video, Megan shares her experience getting an ESA letter through My ESA Therapist."
  },
  {
    "id": 9,
    "slug": "jill-m",
    "name": "Jill M",
    "rating": 5,
    "quote": "“Not only was my ESA request approved, but I also felt truly understood. Today, I have my ESA letter and I’m happily living with my pet, Julie, with peace of mind and confidence”",
    "date": "March 24, 2026",
    "isoDate": "2026-03-24",
    "videoId": "RIqLkitZFFs",
    "thumbnail": "https://img.youtube.com/vi/RIqLkitZFFs/oardefault.jpg",
    "youtubeTitle": "ESA Letter Review from Jill M | Real Client Experience",
    "youtubeSummary": "In this video, Jill M shares her experience getting an ESA letter through My ESA Therapist."
  },
  {
    "id": 10,
    "slug": "jason",
    "name": "Jason",
    "rating": 5,
    "quote": "“Once the assessment was complete, the provider confirmed that Murphy does qualify as my ESA. I then received the ESA letter within 24 hours. All thanks to My ESA Therapist. Highly recommended!”",
    "date": "March 31, 2026",
    "isoDate": "2026-03-31",
    "videoId": "rIiqLFA3_VI",
    "thumbnail": "https://img.youtube.com/vi/rIiqLFA3_VI/oardefault.jpg",
    "youtubeTitle": "ESA Letter Review from Jason | Real Client Experience",
    "youtubeSummary": "In this video, Jason shares his experience getting an ESA letter through My ESA Therapist."
  },
  {
    "id": 11,
    "slug": "carol-jones",
    "name": "Carol Jones",
    "rating": 5,
    "quote": "“The process was simple and transparent, and I was able to speak with a real mental health professional. I finally received my ESA letter within 48 hours and felt confident it was done the right way. I’m really glad I found them.”",
    "date": "April 13, 2026",
    "isoDate": "2026-04-13",
    "videoId": "hAvoKepvym4",
    "thumbnail": "https://img.youtube.com/vi/hAvoKepvym4/oardefault.jpg",
    "youtubeTitle": "ESA Letter Review from Carol Jones | Real Client Experience",
    "youtubeSummary": "In this video, Carol Jones shares her experience getting an ESA letter through My ESA Therapist."
  },
  {
    "id": 12,
    "slug": "melodie-joy",
    "name": "Melodie Joy",
    "rating": 5,
    "quote": "“The process was simple, and I connected with a licensed professional from home. After a quick evaluation, I received my ESA letter. \nNow I feel supported every day and have peace of mind. My ESA Therapist made everything easy.”",
    "date": "April 17, 2026",
    "isoDate": "2026-04-17",
    "videoId": "fjRpV_fm_lI",
    "thumbnail": "https://img.youtube.com/vi/fjRpV_fm_lI/oardefault.jpg",
    "youtubeTitle": "ESA Letter Review from Melodie Joy | Real Client Experience",
    "youtubeSummary": "In this video, Melodie Joy shares her experience getting an ESA letter through My ESA Therapist."
  },
  {
    "id": 13,
    "slug": "cary-s",
    "name": "Cary S",
    "rating": 5,
    "quote": "“I had a smooth experience with My ESA Therapist. The process was straightforward, communication was clear, and I received my ESA letter without unnecessary delays.”",
    "date": "April 21, 2026",
    "isoDate": "2026-04-21",
    "videoId": "fwyYFwp9oFk",
    "thumbnail": "https://img.youtube.com/vi/fwyYFwp9oFk/oardefault.jpg",
    "youtubeTitle": "ESA Letter Review from Cary S | Real Client Experience",
    "youtubeSummary": "In this video, Cary S shares their experience getting an ESA letter through My ESA Therapist."
  },
  {
    "id": 14,
    "slug": "helana-c",
    "name": "Helana C",
    "rating": 5,
    "quote": "“I needed an ESA letter and got one online fast, but it was fake. No consultation, nothing legit. Then I came across My ESA Therapist. They did a proper evaluation and connected me with a licensed professional. I received a valid ESA letter that actually worked.”",
    "date": "April 30, 2026",
    "isoDate": "2026-04-30",
    "videoId": "ObAgbpMf4nA",
    "thumbnail": "https://img.youtube.com/vi/ObAgbpMf4nA/maxresdefault.jpg",
    "youtubeTitle": "ESA Letter Review from Helena C | Real Client Experience",
    "youtubeSummary": "In this video, Helena C shares her experience getting an ESA letter through My ESA Therapist."
  },
  {
    "id": 15,
    "slug": "willow",
    "name": "Willow",
    "rating": 5,
    "quote": "“After getting scammed by a random ESA site, I almost gave up on the whole process. Then I came across My ESA Therapist and decided to try one last time. Everything was transparent; I connected with a real licensed provider, and it finally felt genuine.”",
    "date": "May 01, 2026",
    "isoDate": "2026-05-01",
    "videoId": "rxQ0qQycIwI",
    "thumbnail": "https://img.youtube.com/vi/rxQ0qQycIwI/oardefault.jpg",
    "youtubeTitle": "ESA Letter Review from Willow | Real Client Experience",
    "youtubeSummary": "In this video, Willow shares her experience getting an ESA letter through My ESA Therapist."
  },
  {
    "id": 16,
    "slug": "anita-rivas",
    "name": "Anita Rivas",
    "rating": 5,
    "quote": "“Great experience with My ESA Therapist! The process was quick, simple, and fully online. I connected with a licensed therapist who was professional and understanding.”",
    "date": "May 02, 2026",
    "isoDate": "2026-05-02",
    "videoId": "FAs98teKzUk",
    "thumbnail": "https://img.youtube.com/vi/FAs98teKzUk/oardefault.jpg",
    "youtubeTitle": "ESA Letter Review from Anita R | Real Client Experience",
    "youtubeSummary": "In this video, Anita R shares her experience getting an ESA letter through My ESA Therapist."
  },
  {
    "id": 17,
    "slug": "mariah-ogles",
    "name": "Mariah Ogles",
    "rating": 5,
    "quote": "“I was honestly struggling to find a legit ESA letter in Texas, but then I found My ESA Therapist. The whole process was super simple and completely online, no stress at all.”",
    "date": "May 14, 2026",
    "isoDate": "2026-05-14",
    "videoId": "rPtmxr05tsc",
    "thumbnail": "https://img.youtube.com/vi/rPtmxr05tsc/oardefault.jpg",
    "youtubeTitle": "ESA Letter Review from Mariah Ogles | Real Client Experience",
    "youtubeSummary": "In this video, Mariah Ogles shares her experience getting an ESA letter through My ESA Therapist."
  },
  {
    "id": 18,
    "slug": "deana-mckay",
    "name": "Deana Mckay",
    "rating": 5,
    "quote": "“The platform offers an actual telehealth evaluation with a licensed mental health professional, not just some online quiz. The process was so smooth, and I got my letter emailed within 48 hours!”",
    "date": "May 21, 2026",
    "isoDate": "2026-05-21",
    "videoId": "TV4dghtuqak",
    "thumbnail": "https://img.youtube.com/vi/TV4dghtuqak/maxresdefault.jpg",
    "youtubeTitle": "ESA Letter Review from Deana M | Real Client Experience",
    "youtubeSummary": "In this video, Deana M shares her experience getting an ESA letter through My ESA Therapist."
  },
  {
    "id": 19,
    "slug": "sheri-mahnke",
    "name": "Sheri Mahnke",
    "rating": 5,
    "quote": "“I Just gonna give you my honest take on My ESA Therapist-  it’s legit. Real licensed therapists, real telehealth appointment, HIPAA-compliant, and they’re upfront that not everyone gets approved. That honesty is what sold me.”",
    "date": "May 27, 2026",
    "isoDate": "2026-05-27",
    "videoId": "figN4V7ThbM",
    "thumbnail": "https://img.youtube.com/vi/figN4V7ThbM/oardefault.jpg",
    "youtubeTitle": "ESA Letter Review from Sheri Mahnke | Real Client Experience",
    "youtubeSummary": "In this video, Sheri Mahnke shares her experience getting an ESA letter through My ESA Therapist."
  },
  {
    "id": 20,
    "slug": "jessica-g",
    "name": "Jessica G",
    "rating": 5,
    "quote": "“Hi, I am Jessica. I honestly didn’t realize how complicated finding a real ESA provider could be until I started looking. Some websites looked questionable and I almost gave up. Then I came across My ESA Therapist. I liked that they focused on education too, not just selling a service.”",
    "date": "June 03, 2026",
    "isoDate": "2026-06-03",
    "videoId": "CybsnJUGzTM",
    "thumbnail": "https://img.youtube.com/vi/CybsnJUGzTM/oardefault.jpg",
    "youtubeTitle": "ESA Letter Review from Jessica G | Real Client Experience",
    "youtubeSummary": "In this video, Jessica G shares her experience getting an ESA letter through My ESA Therapist."
  },
  {
    "id": 21,
    "slug": "april-e",
    "name": "April E.",
    "rating": 5,
    "quote": "“I found My ESA Therapist and what made me stay was how clearly they explained everything: what an ESA letter is, how evaluations work, and what to watch out for online. The process felt simple, but more importantly, it felt genuine.”",
    "date": "June 05, 2026",
    "isoDate": "2026-06-05",
    "videoId": "Mjf33Y0NvVc",
    "thumbnail": "https://img.youtube.com/vi/Mjf33Y0NvVc/oardefault.jpg",
    "youtubeTitle": "ESA Letter Review from April E | Real Client Experience",
    "youtubeSummary": "In this video, April E shares her experience with My ESA Therapist."
  },
  {
    "id": 22,
    "slug": "leighann",
    "name": "Leighann",
    "rating": 5,
    "quote": "“Hi, I’m Leighann from Akron, Ohio. For a long time, my dog has been a valuable source of comfort during stressful days, but I wasn’t sure how to obtain legitimate ESA letter. That’s when I found My ESA Therapist.”",
    "date": "June 22, 2026",
    "isoDate": "2026-06-22",
    "videoId": "gxdipq0J2No",
    "thumbnail": "https://img.youtube.com/vi/gxdipq0J2No/oardefault.jpg",
    "youtubeTitle": "ESA Letter Review from Leighann | Akron, Ohio",
    "youtubeSummary": "Hear from Leighann in Akron, Ohio as she shares her experience with My ESA Therapist."
  },
  {
    "id": 23,
    "slug": "constance",
    "name": "Constance",
    "rating": 5,
    "quote": "“I never realized how much comfort my emotional support animal could bring until I needed that support the most. Hi, I’m Constance from Houston, Texas, and getting my ESA letter through My ESA Therapist was much easier than I expected.”",
    "date": "July 08, 2026",
    "isoDate": "2026-07-08",
    "videoId": "vId0sRVPY0I",
    "thumbnail": "https://img.youtube.com/vi/vId0sRVPY0I/oardefault.jpg",
    "youtubeTitle": "Houston, Texas ESA Letter Review, Constance Shares Her Experience | My ESA Therapist",
    "youtubeSummary": "Looking for a legitimate ESA letter in Houston, Texas? In this video, Constance from Houston, TX shares her experience with My ESA Therapist."
  },
  {
    "id": 24,
    "slug": "nikki-spark",
    "name": "Nikki Spark",
    "rating": 5,
    "quote": "“Hey, I’m Nikki Spark, and here’s something I wish more people knew about ESA letters. Not every website that promises you a letter approaches the process the right way. That’s why I chose My ESA Therapist. I completed my ESA letter evaluation online, and I received my letter the next day after my evaluation.”",
    "date": "November 26, 2026",
    "isoDate": "2026-11-26",
    "videoId": "khGjdFzDIXM",
    "thumbnail": "https://img.youtube.com/vi/khGjdFzDIXM/hqdefault.jpg",
    "youtubeTitle": "Thinking About Getting an ESA Letter? Watch This First! | Nikki Spark's Honest Experience",
    "youtubeSummary": "Nikki Spark shares her honest experience with My ESA Therapist, what the process was like for her, and what she'd tell anyone considering an emotional support animal."
  },
  {
    "id": 25,
    "slug": "summer-w",
    "name": "Summer W.",
    "rating": 5,
    "quote": "“Hey, I’m Summer and I recently came across My ESA Therapist, and what I liked was that the process involved an actual evaluation with a licensed mental health professional. No confusing myself with random information online. If an ESA letter is something you’re considering, My ESA Therapist is definitely worth looking into!”",
    "date": "November 26, 2026",
    "isoDate": "2026-11-26",
    "videoId": "kBGn5bHPSjs",
    "thumbnail": "https://img.youtube.com/vi/kBGn5bHPSjs/hqdefault.jpg",
    "youtubeTitle": "What REALLY Happens During an ESA Evaluation? Summer W. Shares Her Story!",
    "youtubeSummary": "Summer W shares her honest experience with My ESA Therapist, what the process was like for her, and what she'd tell anyone considering an emotional support animal."
  },
  {
    "id": 26,
    "slug": "lisa-bowers",
    "name": "Lisa Bowers",
    "rating": 5,
    "quote": "“Hi, I’m Lisa from Belleville, WI. I’d been thinking about getting an ESA letter, but kept putting it off because I didn’t know where to start. With so many ESA scams online, I was skeptical. Then I found My ESA Therapist, watched a few of their video testimonials, and felt like I could trust them. I connected with a licensed therapist, and the whole process was simple and straightforward.”",
    "date": "November 26, 2026",
    "isoDate": "2026-11-26",
    "videoId": "k3Vw_c87YUM",
    "thumbnail": "https://img.youtube.com/vi/k3Vw_c87YUM/hqdefault.jpg",
    "youtubeTitle": "Lisa Bowers Shares Her Honest Experience with My ESA Therapist.",
    "youtubeSummary": "Lisa Bowers shares her real experience with My ESA Therapist what the evaluation process was like and what she'd tell anyone considering an emotional support animal."
  },
  {
    "id": 27,
    "slug": "aspen",
    "name": "Aspen",
    "rating": 5,
    "quote": "“Hey, I’m Aspen from Seattle. So, I’d been looking into getting an ESA letter, but honestly, I had no idea where to start. I found My ESA Therapist, and the process was actually really straightforward. I talked with a licensed therapist, and they made me feel really comfortable. The complete process was easy and my ESA letter was delivered the same day.”",
    "date": "November 26, 2026",
    "isoDate": "2026-11-26",
    "videoId": "vKHKf2Kxanc",
    "thumbnail": "https://img.youtube.com/vi/vKHKf2Kxanc/hqdefault.jpg",
    "youtubeTitle": "It Changed Everything | Aspen Shares Her ESA Experience",
    "youtubeSummary": "What is the ESA process actually like? Aspen shares her personal experience with My ESA Therapist from getting evaluated to what the experience meant to her. In this personal testimonial, Aspen talks about her experience seeking emotional support animal documentation and what she would tell someone considering an ESA."
  },
  {
    "id": 28,
    "slug": "brandon-h",
    "name": "Brandon H",
    "rating": 5,
    "quote": "“Hi, I’m Brandon from Wichita. A few months ago, I was going through a difficult time, and my dog was always there to make me feel better. I discovered My ESA Therapist while researching emotional support animals. Their online evaluations with licensed professionals made the process easy. My dog qualified, and I received my ESA letter the very next day. I wish I’d found them sooner. Thanks, My ESA Therapist!”",
    "date": "December 22, 2026",
    "isoDate": "2026-12-22",
    "videoId": "EWnvudiJoBw",
    "thumbnail": "https://img.youtube.com/vi/EWnvudiJoBw/oardefault.jpg",
    "youtubeTitle": "Brandon H’s Dog Got Him Through a Rough Time | My ESA Therapist Review | Wichita, KS",
    "youtubeSummary": "Brandon H from Wichita, Kansas shares how his dog got him through a rough time and how simple his online evaluation with My ESA Therapist felt."
  },
  {
    "id": 29,
    "slug": "samantha-briese",
    "name": "Samantha Briese",
    "rating": 5,
    "quote": "“Hi, I’m Samantha from Illinois! I had questions about ESA requirements and how the evaluation process works. My ESA Therapist made everything clear and easy to understand. Dr. Robert Staaf was very helpful throughout the process, and I received my ESA letter without unnecessary difficulties. It was a smooth experience overall!”",
    "date": "December 28, 2026",
    "isoDate": "2026-12-28",
    "videoId": "F3rk1Ymy7tM",
    "thumbnail": "https://img.youtube.com/vi/F3rk1Ymy7tM/oardefault.jpg",
    "youtubeTitle": "Samantha Briese Shares Her Experience with My ESA Therapist | Customer Review",
    "youtubeSummary": "Samantha Briese from Illinois shares how My ESA Therapist answered her questions about ESA requirements and made the evaluation process clear and easy to follow."
  }
];

/** Newest first; stories sharing a date show the most recently added one first. */
export const VIDEO_TESTIMONIALS = [...STORIES].sort(
  (a, b) => b.isoDate.localeCompare(a.isoDate) || b.id - a.id,
);

export function getVideoTestimonialBySlug(slug: string) {
  return VIDEO_TESTIMONIALS.find((item) => item.slug === slug);
}

export function getAllVideoTestimonialSlugs() {
  return VIDEO_TESTIMONIALS.map((item) => item.slug);
}

export function getRelatedVideoTestimonials(slug: string, count = 3) {
  const index = VIDEO_TESTIMONIALS.findIndex((item) => item.slug === slug);
  if (index < 0) return VIDEO_TESTIMONIALS.slice(0, count);
  const related = [];
  for (let step = 1; related.length < count && step < VIDEO_TESTIMONIALS.length; step += 1) {
    related.push(VIDEO_TESTIMONIALS[(index + step) % VIDEO_TESTIMONIALS.length]);
  }
  return related;
}

export function videoEmbedUrl(videoId: string) {
  return `https://www.youtube.com/embed/${videoId}?rel=0`;
}

export function videoWatchUrl(videoId: string) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}
