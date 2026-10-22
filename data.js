// Copyright (c) 2026 Suraish Kirshan. All Rights Reserved.

const portfolioData = {
  owner: {
    fullName: "Suraish Kirshan",
    jobTitle: "Full Stack Web Developer",
    photo: "images/my_picture.png",
    summary:
      "I build real-world web applications while pursuing my BSCS degree. " +
      "I specialize in turning ideas into working web solutions using the MERN stack.",
  },

  laptopScreenImage: "",

  socialLinks: [
    {
      name: "Email",
      handle: "sureshkamar3000@gmail.com",
      url: "mailto:sureshkamar3000@gmail.com",
    },
    {
      name: "Resume",
      handle: "Download CV (PDF)",
      url: "resume/Suraish_Kirshan_Resume.pdf",
    },
    {
      name: "GitHub",
      handle: "github.com/Master-Suraish",
      url: "https://github.com/Master-Suraish",
    },
    {
      name: "LinkedIn",
      handle: "linkedin.com/in/suraish-kirshan",
      url: "https://www.linkedin.com/in/suraish-kirshan",
    },
    {
      name: "X",
      handle: "x.com/SuraishKirshan",
      url: "https://x.com/SuraishKirshan",
    },
  ],

  skillGroups: [
    {
      groupName: "Frontend",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Tailwind CSS",
        "Bootstrap",
      ],
    },
    {
      groupName: "Backend",
      skills: [
        "TypeScript",
        "Node.js",
        "Express",
        "MongoDB",
        "Mongoose",
        "Zod", "JWT",
        "Bcrypt",
        "Nodemailer", "Cloudinary",
      ],
    },
    {
      groupName: "Tools & Testing",
      skills: ["Git", "GitHub", "VS Code", "Postman"],
    },
  ],

  experience: {
    currentWork: "Mentorship Intern at Bano Qabil Incubation Center",
    currentlyLearning: "Backend architecture with Node.js and TypeScript",
    topicsToDiscuss: "React, Node.js, databases and full-stack development",
  },

  education: {
    degrees: [
      {
        title: "BS Computer Science (BSCS)",
        place: "Virtual University of Pakistan",
        period: "2026 - 2030 (expected)",
        about:
          "Currently pursuing BS Computer Science, focusing on strong programming fundamentals.Building skills in problem-solving and software development.",
      },
    ],
    courses: [
      {
        title: "WebWease",
        place: "Bano Qabil",
        period: "Nov 2025 - Jan 2026",
        about: "Backend Development with Node.js",
        tags: [
          "TypeScript",
          "Node.js",
          "Express",
          "MongoDB",
          "Mongoose",
          "Zod",
          "JWT",
          "Bcrypt",
          "Nodemailer", "Postman", "Cloudinary"
        ],
      },

      {
        title: "WebWarp",
        place: "Bano Qabil",
        period: "June 2025 - Sept 2025",
        about: "Frontend Development with React",
        tags: ["React.js", "Tailwind CSS", "JavaScript (ES6+)", "Git", "GitHub"],
      },
      {
        title: "WebWizard",
        place: "Bano Qabil",
        period: "Sept 2024 - Dec 2024",
        about: "Website Development with HTML, CSS and JavaScript",
        tags: ["HTML", "CSS", "JavaScript"],
      },

    ],
    certificates: [
      {
        title: "AI Hackathon Participation",
        issuedBy: "Alibaba Cloud AI Hackathon",
        date: "03 Oct, 2026",
        image: "images/Certificates/AI_hackathon_participation_certificate.png",
      },
      {
        title: "WebWease Provisional Certificate",
        issuedBy: "Bano Qabil",
        date: "04 May, 2026",
        image: "images/Certificates/webwease_certificate.png",
      }, {
        title: "WebWarp Provisional Certificate",
        issuedBy: "Bano Qabil",
        date: "04 May, 2026",
        image: "images/Certificates/webwarp_certificate.png",
      },
      {
        title: "Digital Literacy",
        issuedBy: "Digiskills.pk",
        date: "20 July, 2026",
        image: "images/Certificates/Digital_literacy_certificate.png",
      },
      {
        title: "Preparing for a successful tech career",
        issuedBy: "Fluxxion",
        date: "02 Nov, 2025",
        image: "images/Certificates/fluxxion_participation_certificate.png",
      },
      {
        title: "WebWizard",
        issuedBy: "Bano Qabil",
        date: "02 June, 2025",
        image: "images/Certificates/webwizard_certificate.jpg",
      },
    ],
  },

  projects: [
    {
      name: "MindCare AI",
      tagline: "AI Mental Wellness Companion",
      summary:
        "Full-stack wellness platform: AI journaling with mood insight, a supportive AI chat companion, " +
        "guest mode, a mood analytics dashboard and 4 languages. Built for the Alkhidmat x Alibaba AI Hackathon with Alibaba Cloud Qwen.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Express",
        "MongoDB",
        "JWT",
        "Alibaba Qwen",
      ],
      image: "images/Projects/MindCareAI.png",
      liveUrl: "",
      codeUrl: "https://github.com/Master-Suraish/MindCare-AI",
      isClientProject: false,
    },
    {
      name: "FoodHub",
      tagline: "Full-Stack Restaurant Web App",
      summary:
        "Full-stack restaurant app with separate Admin, User and Public dashboards, " +
        "email verification, secure JWT login and automated email receipts.",
      technologies: [
        "TypeScript",
        "Node.js",
        "Express",
        "MongoDB",
        "Mongoose",
        "Zod",
        "JWT",
        "Bcrypt",
        "Nodemailer",
      ],
      image: "images/Projects/FoodHub.png",
      liveUrl: "https://foodhub-sur.vercel.app/",
      codeUrl:
        "https://github.com/Master-Suraish/FoodHub-Restaurant-Web-App",
      isClientProject: false,
    },
    {
      name: "BQICL",
      tagline: "Real-Time Cricket Auction System",
      summary:
        "Real-time player bidding platform for the Bano Qabil Incubation tournament. " +
        "I built the frontend; it ran on 20+ PCs during live events.",
      technologies: ["EJS", "JavaScript", "CSS", "Node.js", "Express"],
      image: "images/Projects/bqicl.png",
      liveUrl: "https://bqicl.onrender.com/",
      codeUrl: "https://github.com/Banoqabil-Incuabtion-Center/bqicl",
      isClientProject: false,
    },
    {
      name: "RedBlood",
      tagline: "Blood Donation Finder",
      summary:
        "Mobile-first blood donation finder that connects donors with seekers, " +
        "with React-based donor search and filtering, styled with Tailwind CSS.",
      technologies: ["React.js", "Tailwind CSS", "JavaScript (ES6+)"],
      image: "images/Projects/RedBlood.png",
      liveUrl:
        "https://master-suraish.github.io/WebWarp-ReactJS/React-Projects/Build-Folders/RedBlood.com-Build/index.html",
      codeUrl:
        "https://github.com/Master-Suraish/WebWarp-ReactJS/tree/main/React-Projects/RedBlood.com",
      isClientProject: false,
    },
  ],

  reviews: [],
};
