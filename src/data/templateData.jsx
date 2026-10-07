import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaHome, FaUser, FaBriefcase, FaGraduationCap, FaCode } from 'react-icons/fa';

export const BLUEPRINT_INFO = {
  name: "Aboi Samson Aboi",
  roles: ["Software Engineer", "Frontend Developer", "Backend Developer", "Gamer"],
  bio: "I am a passionate Software Engineer with years of experience building modern web applications. I specialize in React, Django, and creating software that serves the community. I love turning complex problems into simple, beautiful, and intuitive interfaces.",
  email: "aboisamson@gmail.com",
  nationality: "Nigerian",
  languages: "English",
  gender: "Male"
};

export const BLUEPRINT_SOCIALS = [
  { name: "GitHub", url: "https://github.com/aboisam", icon: <FaGithub /> },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/sam-aboi", icon: <FaLinkedin /> },
  { name: "Twitter", url: "https://twitter.com/sam_aboi?s=09", icon: <FaTwitter /> },
  { name: "Email", url: "mailto:aboisamson@gmail.com", icon: <FaEnvelope /> }
];

export const BLUEPRINT_NAV = [
  { name: "Home", id: "home", icon: <FaHome /> },
  { name: "About", id: "about", icon: <FaUser /> },
  { name: "Skills", id: "skills", icon: <FaCode /> },
  { name: "Education", id: "education", icon: <FaGraduationCap /> },
  { name: "Projects", id: "projects", icon: <FaBriefcase /> },
  { name: "Contact", id: "contact", icon: <FaEnvelope /> }
];

export const BLUEPRINT_SKILLS = {
  languages: ["JavaScript", "Python", "HTML", "CSS", "SQL"],
  frameworks: ["React", "Django", "Node.js", "Express", "Vite"],
  tools: ["Git", "GitHub", "AWS", "Figma", "VS Code"]
};

export const BLUEPRINT_PROJECTS = [
  {
    title: "Petro Track",
    description: "A comprehensive tracking application featuring a robust Django backend and a dynamic React frontend.",
    image: "/images/portfolio1.png",
    githubUrl: "https://github.com/aboisam/petrotrack",
    liveUrl: "#",
    techStack: ["React", "Django", "Python"]
  },
  {
    title: "DevShelf Backend",
    description: "A scalable backend infrastructure built for DevShelf to manage users and resources efficiently.",
    image: "/images/portfolio2.png",
    githubUrl: "https://github.com/aboisam/DevShelf-Backend",
    liveUrl: "#",
    techStack: ["Node.js", "Express", "MongoDB"]
  },
  {
    title: "Employee System",
    description: "A web application designed to streamline HR processes and manage employee data.",
    image: "/images/portfolio3.png",
    githubUrl: "https://github.com/aboisam/employee-management-system",
    liveUrl: "#",
    techStack: ["React", "State Management"]
  }
];
