import Image from 'next/image';
import styles from '../styles/ProjectCard.module.css';

interface ProjectProps {
  title: string;
  image: string;
  description: string;
}

export default function ProjectCard({ title, image, description }: ProjectProps) {
  return (
    <div className={styles.card}>
      <Image src={image} alt={title} width={300} height={200} />
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}
