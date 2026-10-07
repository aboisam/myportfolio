import React from 'react';
import { FaCode, FaPaintBrush, FaDesktop, FaChartLine } from 'react-icons/fa';

export const PERSONAL_INFO = {
  name: "Aboi Samson Aboi",
  role: "Software Engineer",
  taglines: ["Software Engineer", "Frontend Developer", "Backend Developer", "UI/UX Enthusiast"],
  description: "A passionate software engineer with years of experience in the industry. My expertise lies in HTML, CSS, JavaScript, React, and modern full-stack development. As a developer, I'm always looking for new and exciting ways to use technology to improve the world around us. I'm particularly interested in building software that serves the community and makes a positive impact. I ❤️ coding.",
  email: "aboisamson@gmail.com", // Placeholder, user can update
  phone: "+1234567890", // Placeholder
};

export const SOCIAL_LINKS = [
  { name: "GitHub", url: "https://github.com/aboisam", icon: "github" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/sam-aboi", icon: "linkedin" },
  { name: "Twitter", url: "https://twitter.com/sam_aboi?s=09", icon: "twitter" },
  { name: "Instagram", url: "https://instagram.com/sam_aboi11?igshid=ZDdkNTZiNTM=", icon: "instagram" },
  { name: "Facebook", url: "https://www.facebook.com/aboi.samson", icon: "facebook" }
];

export const CERTIFICATIONS = [
  {
    title: "AWS Certified Developer Associate",
    issuer: "Amazon Web Services",
    icon: "aws"
  },
  {
    title: "CAPM",
    issuer: "Project Management Institute",
    icon: "pmi"
  }
];

export const SERVICES = [
  {
    title: "Software Engineering",
    description: "Building scalable, maintainable, and robust software applications using modern technologies and best practices.",
    icon: <FaCode />
  },
  {
    title: "Frontend Development",
    description: "Creating highly responsive and visually stunning user interfaces with React, Vue, or Vanilla JS.",
    icon: <FaDesktop />
  },
  {
    title: "Backend Development",
    description: "Designing reliable RESTful APIs, managing databases, and ensuring secure server-side logic.",
    icon: <FaPaintBrush />
  },
  {
    title: "FinTech & Algorithmic Trading",
    description: "Developing specialized financial tools, including algorithmic trading bots and analysis dashboards.",
    icon: <FaChartLine />
  }
];

export const PROJECTS = [
  {
    title: "Petro Track",
    description: "A comprehensive tracking and management application currently in active development, featuring a Django backend and a React frontend.",
    image: "/images/portfolio1.png",
    githubUrl: "https://github.com/aboisam/petrotrack",
    liveUrl: "#",
    tags: ["React", "Django", "Python", "JavaScript"]
  },
  {
    title: "DevShelf Backend",
    description: "A robust and scalable backend infrastructure built for DevShelf, managing users, resources, and data efficiently.",
    image: "/images/portfolio2.png",
    githubUrl: "https://github.com/aboisam/DevShelf-Backend",
    liveUrl: "#",
    tags: ["Node.js", "Express", "MongoDB", "Backend"]
  },
  {
    title: "Employee Management System",
    description: "A modern web application designed to streamline HR processes, manage employee data, and improve operational efficiency.",
    image: "/images/portfolio3.png",
    githubUrl: "https://github.com/aboisam/employee-management-system",
    liveUrl: "#",
    tags: ["React", "State Management", "UI/UX"]
  },
  {
    title: "Gold Trading Bot",
    description: "An automated algorithmic trading bot tailored for the gold market, integrating real-time financial APIs and execution logic.",
    image: "/images/portfolio4.png",
    githubUrl: "#",
    liveUrl: "#",
    tags: ["Python", "Algorithmic Trading", "Finance APIs"]
  }
];
