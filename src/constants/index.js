
export const PROFILE = {
  name: "Manav Jain",
  title: "Software Engineer",
  location: "Atlanta, GA",
  socials: {
    linkedin: "https://www.linkedin.com/in/manavjain179/",
    github: "https://github.com/manavjain179/",
    instagram: "https://www.instagram.com/manavjain179/",
  },
};

export const HERO_CONTENT = `Full stack engineer building end-to-end web platforms and AI automation—shipping internal tools, conversational agents, and resilient backend pipelines that drive measurable growth.`;

export const ABOUT_PARAGRAPHS = [
  `I am a dedicated full stack developer and software engineer with a strong foundation in both front-end and back-end technologies. Through my diverse experiences, I've developed a passion for creating efficient and user-friendly web applications.`,
  `My academic background, complemented by practical projects and certifications, fuels my enthusiasm for continuous learning and growth in the tech industry.`,
];

// Wrap text in **double asterisks** to emphasise a result.
export const EXPERIENCES = [
  {
    period: "Sep 2024 – Present",
    role: "Software Engineer",
    company: "Motus Nova",
    highlights: [
      "Developed a CRM platform that replaced rigid Google Forms and Sheets with a flexible, scalable solution by offering two key applications: a Form Builder for internal teams to create dynamic data collection forms and a public-facing View Builder for **1,000+ users** to seamlessly view, update, and manage patient, doctor, clinic, and hospital information.",
      "Built an AI-powered sales training platform—including automated trainers, audio flashcards, and mock demos—that delivers personalized feedback, scales onboarding without manager oversight, and saves **$1,000+ and 15–20 hours per rep** through fully autonomous, high-impact training.",
      "Developed a web crawler using SerpAPI to retrieve phone and fax numbers of doctors' offices for patients' medical records and prescriptions, achieving **78.17% accuracy** and saving approximately **2 hours of manual work daily**.",
      "Developed and integrated an AI chatbot for the company's website, enhancing user engagement and boosting lead generation, increasing the number of leads from the chatbot by **100%**.",
      "Streamlined insurance processes by automating the creation and dispatch of signable delivery tickets with the DocuSeal API, saving **3 minutes per order**.",
    ],
    technologies: ["React.js", "Node.js", "PostgreSQL", "AWS", "Python", "REST APIs", "OpenAI"],
  },
  {
    period: "Aug 2024 – Sep 2024",
    role: "Web Developer",
    company: "Collin College",
    highlights: [
      "Built a Canvas cross-listing tool used by **1,000+ instructors**, improving course administration time by **60%**.",
      "Automated account deactivation in Canvas with Python, cutting unauthorized access incidents by **80%**.",
    ],
    technologies: ["Python", "Flask", "REST APIs", "Instructure Canvas"],
  },
  {
    period: "Jun 2023 – May 2024",
    role: "Software Engineer Intern",
    company: "CyberForce|Q",
    highlights: [
      "Engineered a robust monitoring solution for client alerts, optimizing PostgreSQL database queries to ensure **24/7 cycles**, facilitating prompt responses and improved client communication.",
      "Spearheaded the automation of security incidents and development of playbooks for SOC automation in Google Chronicle, utilizing SOAR products to achieve a **45% reduction** in incident response time.",
      "Implemented multi-stage Docker builds for Flask apps to reduce image size by **35%**, accelerating GKE deployments.",
    ],
    technologies: ["Python", "Flask", "PostgreSQL", "Docker", "GCP", "Google Chronicle", "REST APIs"],
  },
  {
    period: "May 2021 – Jun 2021",
    role: "Frontend Developer Intern",
    company: "GOLS EdTech Pvt. Ltd.",
    highlights: [
      "Optimized efficiency and user experience, resulting in a **12% increase** in website traffic.",
      "Leveraged expertise in jQuery, Bootstrap, HTML5, JavaScript, and CSS to refine and elevate the user interface.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "jQuery", "Bootstrap"],
  },
  {
    period: "Aug 2020 – Mar 2021",
    role: "Full Stack Developer Intern",
    company: "DY Patil University",
    highlights: [
      "Built a system to manage transcript data for **1,000+ students** in the Bachelor of Dental Surgery program.",
      "Engineered a data management system that cut manual work by **70%** and reduced duplicate or erroneous records.",
    ],
    technologies: ["PHP", "MySQL", "HTML", "CSS", "Bootstrap"],
  },
];

export const SKILLS = [
  { group: "Front end", items: ["React", "Next.js", "HTML", "CSS", "Bootstrap", "jQuery"] },
  { group: "Back end", items: ["Node.js", "Python", "Flask", "Django", "FastAPI", "Spring Boot", "PHP"] },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB"] },
  { group: "Cloud and AI", items: ["AWS", "GCP", "Docker", "OpenAI", "Vapi AI"] },
];

export const PROJECTS = [
  {
    title: "E-Commerce Website",
    description:
      "A fully functional e-commerce website with product listing, shopping cart, and user authentication.",
    highlights: [
      "Implemented a robust Model-View-Controller (MVC) architecture to craft a sophisticated E-commerce web application.",
      "Added modular functionality for subsequent controllers, developed Inventory Management and State Management.",
    ],
    technologies: ["Java", "Spring Boot", "Thymeleaf", "Hibernate", "MySQL"],
  },
  {
    title: "NFT Transaction System",
    description:
      "An application for buying and selling NFTs using USD and Ethereum.",
    highlights: [
      "Infused functionality that allows traders to see NFTs they own and their current market price in USD and Ethereum.",
      "Achieved critical functionality as the system allows cancellations of transactions up to 15 mins after their submission.",
    ],
    technologies: ["Python", "Flask", "MySQL"],
  },
  {
    title: "Bookstore Application",
    description:
      "A full-stack web application for managing a collection of books.",
    technologies: ["Node.js", "Express", "MongoDB", "React", "Vite", "Tailwind CSS"],
  },
];
// Add `link: "https://github.com/..."` to any project to show a "View code" link.

export const PUBLICATIONS = [
  {
    title: "Machine Translation Systems for English Captions to Hindi Language Using Deep Learning",
    venue: "3rd International Conference on Automation, Computing and Communication (ICACC-2022)",
    date: "Apr 2022",
    link: "https://www.researchgate.net/publication/360417746_Machine_Translation_Systems_for_English_Captions_to_Hindi_Language_Using_Deep_Learning",
  },
];

export const CONTACT = {
  address: "Atlanta, GA",
  phoneNo: "(+1) 945-244-8745",
  email: "manavjain179@gmail.com",
};
