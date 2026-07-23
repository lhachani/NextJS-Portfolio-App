import Layout from "../components/Layout";
import Image from "next/image";
import styles from "../styles/About.module.css";

export default function About() {
  return (
    <Layout>
      <div className="container">
        <div className={styles.about}>
          <h1 className={styles.title}>About Me</h1>
          <div className={styles.content}>
            <div className={styles.imageWrapper}>
              <Image src="/images/profile.jpg" alt="About me" width={500} height={500} className={styles.image} />
            </div>
            <div className={styles.text}>
              <h2>Passionate Developer with a Creative Vision</h2>
              <p>
                I'm a Full-Stack Developer with 5+ years of experience building web applications. I specialize in React,
                Next.js, and Node.js, and I'm passionate about creating seamless user experiences.
              </p>
              <h3>Skills</h3>
              <div className={styles.skills}>
                <div className={styles.skillCategory}>
                  <h4>Frontend</h4>
                  <ul>
                    <li>React.js</li>
                    <li>Next.js</li>
                    <li>TypeScript</li>
                    <li>CSS/SCSS</li>
                  </ul>
                </div>
                <div className={styles.skillCategory}>
                  <h4>Backend</h4>
                  <ul>
                    <li>Node.js</li>
                    <li>Express.js</li>
                    <li>Python</li>
                    <li>PostgreSQL</li>
                  </ul>
                </div>
                <div className={styles.skillCategory}>
                  <h4>Tools</h4>
                  <ul>
                    <li>Git/GitHub</li>
                    <li>Docker</li>
                    <li>AWS</li>
                    <li>Figma</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
