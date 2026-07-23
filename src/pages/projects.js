import Layout from "../components/Layout";
import ProjectCard from "../components/ProjectCard";
import styles from "../styles/Projects.module.css";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description:
        "A full-featured e-commerce platform with product management, shopping cart, and payment processing.",
      image: "/images/project1.jpg",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "#",
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Real-time task management application with team collaboration features and progress tracking.",
      image: "/images/project2.jpg",
      tech: ["Next.js", "Firebase", "TailwindCSS"],
      link: "#",
    },
    {
      id: 3,
      title: "Portfolio Website",
      description: "Modern, responsive portfolio website built with Next.js and optimized for performance.",
      image: "/images/project3.jpg",
      tech: ["Next.js", "CSS Modules", "Vercel"],
      link: "#",
    },
    {
      id: 4,
      title: "Weather Dashboard",
      description: "Interactive weather dashboard with real-time data visualization and location-based forecasts.",
      image: "/images/project1.jpg",
      tech: ["React", "D3.js", "Weather API"],
      link: "#",
    },
    {
      id: 5,
      title: "Blog Platform",
      description: "Full-featured blog platform with markdown support, user authentication, and comments.",
      image: "/images/project2.jpg",
      tech: ["Next.js", "GraphQL", "PostgreSQL"],
      link: "#",
    },
    {
      id: 6,
      title: "Mobile Fitness App",
      description: "Cross-platform fitness tracking app with workout plans and progress monitoring.",
      image: "/images/project3.jpg",
      tech: ["React Native", "Node.js", "MongoDB"],
      link: "#",
    },
  ];

  return (
    <Layout>
      <div className="container">
        <div className={styles.projects}>
          <h1 className={styles.title}>My Projects</h1>
          <p className={styles.subtitle}>
            Here are some of the projects I've worked on. Each project demonstrates different skills and technologies.
          </p>
          <div className={styles.grid}>
            {projects.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}

// Server-side rendering for dynamic content
export async function getServerSideProps() {
  // You can fetch real data from an API here
  return {
    props: {}, // Will be passed to the page component
  };
}
