import Header from '../components/Header';
import Footer from '../components/Footer';
import ProjectCard from '../components/ProjectCard';

export default function Projects() {
  const projects = [
    { id: 1, title: "Projet React", image: "/project1.jpg", description: "Application web avec React." },
    { id: 2, title: "Projet Next.js", image: "/project1.jpg", description: "Portfolio avec Next.js." }
  ];

  return (
    <>
      <Header />
      <main>
        <h1>Mes Projets</h1>
        {projects.map(p => (
          <ProjectCard key={p.id} {...p} />
        ))}
      </main>
      <Footer />
    </>
  );
}
