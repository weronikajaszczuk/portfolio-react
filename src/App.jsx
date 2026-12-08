import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import profilePic from './assets/form6.jpg';
import {
  navLinks,
  heroData,
  aboutData,
  skillsData,
  projectsData,
  footerData,
} from './data/portfolioData';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    if (theme === 'dark') {
      document.body.setAttribute('data-theme', 'dark');
    } else {
      document.body.removeAttribute('data-theme');
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <>
      <Header
        logoText={footerData.author}
        navLinks={navLinks}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main>
        <Hero
          greeting={heroData.greeting}
          description={heroData.description}
          ctaText={heroData.ctaText}
          ctaLink={heroData.ctaLink}
          profileImage={profilePic}
        />

        <About title={aboutData.title} content={aboutData.content} />

        <Skills title="Moje Umiejętności" skills={skillsData} />

        <Projects title="Zrealizowane Projekty" projects={projectsData} />
      </main>

      <Footer
        author={footerData.author}
        year={footerData.year}
        email={footerData.email}
      />

      <BackToTop />
    </>
  );
}

export default App;