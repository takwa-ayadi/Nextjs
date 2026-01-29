import Header from '../components/Header';
import Footer from '../components/Footer';
import Image from 'next/image';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <h1>Bienvenue sur mon Portfolio</h1>
        <Image src="/profile.jpg" alt="Photo de profil" width={200} height={200} />
        <p>Je suis Takwa, étudiante en informatique passionnée par le développement et l’IA.</p>
      </main>
      <Footer />
    </>
  );
}
