// Ridgeline · Make it yours here. Save this file, then refresh index.html.
// Paths are relative to index.html. Use public contact details and HTTPS links.
const portfolio = {
  name: ["Daniel", "Quintana"],
  initials: "DQ",
  role: "Full-Stack Software Engineer",
  status: "Available for work", // Leave blank to hide the availability indicator.
  location: "Oregon, USA",
  timeZone: "America/Los_Angeles",
  email: "danielqcodes@gmail.com",
  github: "https://github.com/codervandan",
  linkedin: "https://www.linkedin.com/in/d-quintanac/",
  intro: "I build web apps, connect APIs, and automate the work that slows teams down.",
  contact: "I’m open to full-time engineering roles, freelance projects, and contract work.",
  landscape: {
    day: "assets/images/ridge-day.webp",
    night: "assets/images/ridge-night.webp",
  },

  // Set to your published GitHub URL to show a fork link. GitHub Pages can detect it automatically.
  repository: "",
  template: { name: "Ridgeline", archive: "" },

  // Add or remove projects freely. Each demo is optional. Remove “demo” for a text-only case study.
  projects: [
    {
      title: "Discord Checkout",
      category: "Client work",
      image: "assets/images/checkout.webp",
      summary: "A Discord upgrade button that remembers who referred each member.",
      stack: ["Cloudflare Workers", "Discord", "Whop", "Make.com"],
      problem: "Members could join for free through an affiliate and upgrade in Discord weeks later. A single checkout link would lose the original referral.",
      solution: "I connected a Discord button to a Cloudflare Worker. It checks the member’s referral through Make.com and builds the right Whop link for the plan they choose. Direct signups keep a direct link.",
      detail: "An unavailable lookup is different from a confirmed direct signup. If the lookup fails, the button asks the member to retry so a referral can’t silently disappear.",
      demo: "checkout",
      links: [],
      note: "Client source is private. This example uses fictional data and never starts a purchase.",
    },
    {
      title: "What to Wear",
      category: "Full-stack app",
      image: "assets/images/jacket.webp",
      summary: "A weather-aware wardrobe that suggests what to wear from your own clothes.",
      stack: ["React", "Node.js", "Express", "MongoDB"],
      problem: "A temperature alone doesn’t tell you which pieces in your closet will work today.",
      solution: "I turned weather API readings into three categories and used React to filter a wardrobe. The profile and home views share the current user and temperature unit.",
      detail: "I kept browsing public. The Express API checks authentication for changes and verifies that you own a garment before you delete it.",
      demo: "weather",
      links: [
        ["Frontend code", "https://github.com/codervandan/se_project_react"],
        ["Backend code", "https://github.com/codervandan/se_project_express"],
      ],
      note: "Try a sample temperature. The demo uses the app’s thresholds with an example wardrobe.",
    },
    {
      title: "Spots",
      category: "Frontend app",
      image: "assets/images/spots.webp",
      summary: "A responsive photo gallery for sharing places, adding captions, and liking photos.",
      stack: ["JavaScript", "HTML", "CSS", "Webpack"],
      problem: "A gallery has to work just as well after someone adds a new photo as it did when the page first loaded.",
      solution: "I built a reusable card in JavaScript. The initial photos and new posts share the same preview, like, and delete behavior. The grid adapts to the available screen width.",
      detail: "I used the same validation routine for multiple forms. It resets when a dialog reopens, so an old error doesn’t follow you into the next edit.",
      demo: "spots",
      links: [["Source code", "https://github.com/codervandan/se_project_spots3"]],
      note: "Edit this example caption or like the picture. Changes stay in this demo until you close it.",
    },
  ],

  bio: [
    "I’m a software engineer in Oregon. In technical support, I learned to start with what someone was trying to do when something broke. I still start there when I write code.",
    "These days I work across React interfaces, Node.js APIs, and automation. One of my favorite problems was making sure a referral survived the trip from a free signup to a paid Discord membership.",
  ],
  experience: [
    {
      title: "Software Engineering Extern",
      organization: "Synthesis Workshop NPO",
      when: "Sep – Nov 2026",
      detail: "Traced how a course builder saved edits, from React and TypeScript components through GraphQL mutations to Prisma models.",
    },
    {
      title: "Technical Support Specialist",
      organization: "Honeywell Hospitality",
      when: "2026",
      detail: "Troubleshot hotel lock systems, documented failures, and helped teams distinguish hardware problems from software issues.",
    },
  ],

  // Replace these groups with your own training or milestones. Set journey to null to hide it.
  journey: {
    title: "My TripleTen journey",
    caption: "I completed TripleTen’s software engineering curriculum in 2026. Here’s where the lessons show up in my work.",
    groups: [
      {
        label: "Layout & responsive design",
        range: "Sprints 0–3",
        lessons: [
          "HTML and CSS foundations",
          "Semantic page structure",
          "Reusable styles and advanced layouts",
          "Adaptive layouts across screen sizes",
        ],
        takeaway: "In Spots, I used a flexible gallery grid so photos stay readable on a phone and fill the space on a desktop.",
        link: ["Explore Spots", "https://github.com/codervandan/se_project_spots3/tree/main/src"],
      },
      {
        label: "JavaScript & APIs",
        range: "Sprints 4–8",
        lessons: [
          "JavaScript and DOM events",
          "Data, logic, and array methods",
          "Building elements from data",
          "Form validation and feedback",
          "Asynchronous requests and APIs",
        ],
        takeaway: "I built Spots cards from data, then used the same idea in What to Wear to turn a weather response into values the interface could use.",
        link: ["Read the weather adapter", "https://github.com/codervandan/se_project_react/blob/main/src/utils/weatherApi.js"],
      },
      {
        label: "React interfaces",
        range: "Sprints 9–11",
        lessons: [
          "React components and props",
          "Hooks and shared state",
          "Navigation with React Router",
        ],
        takeaway: "The wardrobe and profile pages in What to Wear share the active user. I used React context so both views stay in sync after a profile edit.",
        link: ["See the React app", "https://github.com/codervandan/se_project_react/blob/main/src/components/App/App.jsx"],
      },
      {
        label: "Backend & deployment",
        range: "Sprints 12–15",
        lessons: [
          "Node.js, Express, and MongoDB",
          "Server authentication and permissions",
          "Sign-in flows and protected React routes",
          "Middleware and cloud deployment",
        ],
        takeaway: "What to Wear lets visitors browse before signing in. The API registers the public routes first and applies authentication before the routes that change a wardrobe.",
        link: ["Inspect the API routes", "https://github.com/codervandan/se_project_express/blob/main/routes/index.js"],
      },
      {
        label: "Externship & career",
        range: "Sprints 16–17",
        lessons: [
          "Externship in an existing codebase",
          "Career preparation and project storytelling",
        ],
        takeaway: "At Synthesis Workshop, I followed an edit from a course builder’s input field to its database model. Explaining where a save could fail was as important as finding the code.",
      },
    ],
  },
};
