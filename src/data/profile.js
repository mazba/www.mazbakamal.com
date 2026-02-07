/**
 * Static profile data
 * Update this file with your personal information
 */

export const profileData = {
  name: "Mazba Kamal",
  title: "Software Engineer",
  location: "Sydney, Australia",

  // Animated bio texts (typewriter effect)
  // Each text will be typed out, paused, then deleted before showing the next
  bioTexts: [
    "A software creative building elegant solutions.",
    "A product thinker focused on user impact.",
    "A technical leader mentoring engineering teams.",
    "An architect designing scalable systems.",
    "A builder who loves Tonkotsu ramen.",
  ],

  // Profile image
  // TODO: Replace with your actual profile image
  image: {
    src: "/assets/mazbakamal.com2.png",
    alt: "Mazba Kamal",
  },

  // Contact information
  contact: {
    email: "mazba.cse[at]gmail.com",
    location: "",
  },

  // Social links
  social: [
    {
      name: "GitHub",
      url: "https://github.com/mazba",
    },
    {
      name: "Twitter",
      url: "https://twitter.com/mazba_kamal",
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/md-mazba-kamal",
    },
  ],

  // Intro section - bold heading with decorated keywords + paragraph
  intro: {
    // Each item is either plain text or a highlighted keyword
    // type: "text" for normal bold text, "highlight" for decorated keyword
    heading: [
      { type: "text", value: "I " },
      { type: "highlight", value: "build", color: "text-green-600", decoration: "underline decoration-green-400 decoration-wavy underline-offset-4" },
      { type: "text", value: " scalable systems, " },
      { type: "highlight", value: "lead", color: "text-blue-600", decoration: "underline decoration-blue-400 decoration-wavy underline-offset-4" },
      { type: "text", value: " teams, and " },
      { type: "highlight", value: "ship", color: "text-amber-600", decoration: "underline decoration-amber-400 decoration-wavy underline-offset-4" },
      { type: "text", value: " products" },
    ],
    paragraph: "I'm Mazba, a software engineer who leads creation of scalable and secure web-based solutions. I blend product thinking with technical excellence — from system design and microservices to team mentoring and delivery. Check out my blog or see some of my projects below. Thanks for stopping by!",
  },
};
