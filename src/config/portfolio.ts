export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  tech: string[];
  category: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  image: string;
  metrics: { label: string; value: string }[];
}

export interface Skill {
  name: string;
  level: number;
  years: number;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  skills: string[];
  logoText: string;
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
}

export interface PortfolioData {
  name: string;
  lastName: string;
  title: string;
  roles: string[];
  bio: string;
  avatarUrl: string;
  resumeUrl: string;
  availability: "Open to Work" | "Unavailable";
  socials: {
    github: string;
    linkedin: string;
    twitter: string;
    instagram: string;
    email: string;
  };
  projects: Project[];
  skills: {
    languages: Skill[];
    frameworks: Skill[];
    tools: Skill[];
    devops: Skill[];
  };
  experience: Experience[];
  achievements: Achievement[];
  stats: {
    value: number;
    suffix: string;
    label: string;
  }[];
}

export const portfolioData: PortfolioData = {
  name: "Sumit",
  lastName: "Kumar Modi",
  title: "Web Developer & BCA Student",
  roles: [
    "Web Developer",
    "BCA Student",
    "Database Manager",
    "Problem Solver"
  ],
  bio: "Final-year BCA student with strong knowledge in web development and database management. Seeking an opportunity to apply programming skills and contribute to innovative IT solutions.",
  avatarUrl: "/Sumit_Profile.jpg",
  resumeUrl: "/Sumit_Kumar_Modi_CV.pdf",
  availability: "Open to Work",
  socials: {
    github: "https://github.com/SumitKrModi",
    linkedin: "https://linkedin.com/in/sumit-kumar-modi-b88b44316",
    twitter: "https://x.com",
    instagram: "https://instagram.com",
    email: "mailto:sumitkr0514@gmail.com"
  },
  stats: [
    { value: 9.15, suffix: "", label: "Current CGPA" },
    { value: 2, suffix: "+", label: "Major Projects" },
    { value: 15, suffix: "+", label: "Components Built" },
    { value: 5, suffix: "k+", label: "Movies Processed" }
  ],
  projects: [
    {
      id: "portfolio-website",
      title: "Personal Portfolio Website",
      shortDescription: "A fully responsive personal portfolio website with smooth animations.",
      description: "Built a fully responsive portfolio website using React and Tailwind CSS. Created 15+ reusable components with smooth animations using Framer Motion. Implemented seamless navigation via React Router for improved UX. Deployed on Vercel, ensuring 99% uptime and fast global access.",
      tech: ["React", "Tailwind CSS", "Vite", "Framer Motion"],
      category: "React",
      liveUrl: "https://github.com",
      githubUrl: "https://github.com",
      featured: true,
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
      metrics: [
        { label: "Uptime", value: "99%" },
        { label: "Components", value: "15+" }
      ]
    },
    {
      id: "movielens-mrs",
      title: "MovieLens (MRS)",
      shortDescription: "A content-based movie recommendation model and web application.",
      description: "Developed a content-based movie recommendation model using TF-IDF vectorization and cosine similarity on a curated dataset of 5,000 movies. Enhanced recommendation accuracy by 30 percent through advanced text preprocessing and feature engineering of tags, genres and overviews. Built a robust end-to-end ML pipeline for data cleaning, vectorization and similarity score computation. Created a responsive and user-centric web application that delivers top 5 to 10 personalized movie suggestions with optimized performance.",
      tech: ["Python", "Flask", "Scikit-learn", "Pandas", "HTML", "CSS", "JS"],
      category: "Python",
      liveUrl: "https://github.com",
      githubUrl: "https://github.com",
      featured: true,
      image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80",
      metrics: [
        { label: "Dataset", value: "5,000" },
        { label: "Accuracy Boost", value: "30%" }
      ]
    }
  ],
  skills: {
    languages: [
      { name: "Python", level: 90, years: 2 },
      { name: "JavaScript", level: 85, years: 2 },
      { name: "C / C++", level: 85, years: 3 },
      { name: "Java", level: 80, years: 2 }
    ],
    frameworks: [
      { name: "React.js", level: 90, years: 2 },
      { name: "Tailwind CSS", level: 95, years: 2 },
      { name: "Flask", level: 80, years: 1 }
    ],
    tools: [
      { name: "Git & GitHub", level: 90, years: 2 },
      { name: "VS Code", level: 95, years: 3 },
      { name: "HTML5/CSS3", level: 95, years: 3 }
    ],
    devops: [
      { name: "MySQL", level: 85, years: 2 },
      { name: "Vercel", level: 85, years: 1 },
      { name: "Pandas/Scikit-learn", level: 80, years: 1 }
    ]
  },
  experience: [
    {
      id: "edu-1",
      role: "Bachelor of Computer Application",
      company: "Sarala Birla University, Ranchi",
      period: "Aug 2023 - May 2026",
      description: [
        "CGPA: 9.15 (Till 5th Semester)",
        "Final-year student developing strong foundational knowledge in web development and database management."
      ],
      skills: ["C", "C++", "Java", "Python", "MySQL"],
      logoText: "SBU"
    }
  ],
  achievements: [
    {
      id: "ach-1",
      title: "Participated in Smart India Hackathon",
      issuer: "Smart India Hackathon 2025",
      date: "2025",
      description: "Collaborated on real-world problem solving with a team of 6 members."
    },
    {
      id: "ach-2",
      title: "AI Using Python Intern",
      issuer: "NIELIT, Ranchi",
      date: "Recent",
      description: "Completed certification and internship program focused on Artificial Intelligence using Python."
    }
  ]
};
