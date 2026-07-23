import Layout from "../components/Layout";
import Image from "next/image";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <Layout>
      <div className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <div className={styles.heroText}>
              <h1 className={styles.title}>Hi, I'm John Doe</h1>
              <p className={styles.subtitle}>Full-Stack Developer | UI/UX Enthusiast | Problem Solver</p>
              <p className={styles.description}>
                I create beautiful, functional, and user-friendly web applications. Welcome to my portfolio where you
                can explore my work and learn more about me.
              </p>
              <div className={styles.ctaButtons}>
                <a href="/projects" className={styles.primaryBtn}>
                  View My Work
                </a>
                <a href="/contact" className={styles.secondaryBtn}>
                  Get In Touch
                </a>
              </div>
            </div>
            <div className={styles.heroImage}>
              <Image
                src="/images/profile.jpg"
                alt="Profile picture"
                width={400}
                height={400}
                className={styles.profileImage}
                priority
              />
            </div>
          </div>
        </div>
      </div>

      <section className={styles.featuredSection}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Featured Projects</h2>
          <div className={styles.featuredGrid}>
            <div className={styles.featuredItem}>
              <h3>E-Commerce Platform</h3>
              <p>Full-stack e-commerce solution with payment integration</p>
            </div>
            <div className={styles.featuredItem}>
              <h3>Task Management App</h3>
              <p>Collaborative task management with real-time updates</p>
            </div>
            <div className={styles.featuredItem}>
              <h3>Portfolio Website</h3>
              <p>Modern portfolio built with Next.js and responsive design</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
