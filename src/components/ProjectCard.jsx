import Image from "next/image";
import styles from "../styles/ProjectCard.module.css";

export default function ProjectCard({ title, description, image, tech, link }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image src={image} alt={title} width={400} height={250} className={styles.image} />
      </div>
      <div className={styles.content}>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className={styles.techStack}>
          {tech.map((techItem, index) => (
            <span key={index} className={styles.techTag}>
              {techItem}
            </span>
          ))}
        </div>
        <a href={link} target="_blank" rel="noopener noreferrer" className={styles.link}>
          View Project →
        </a>
      </div>
    </div>
  );
}
