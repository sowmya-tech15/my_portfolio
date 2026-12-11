import React from 'react';
import Nodes from './components/Nodes';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Ask from './components/Ask';
import ResumeCta from './components/ResumeCta';
import Contact from './components/Contact';

export default function App() {
  return (
    <>
      <Nodes />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Ask />
        <ResumeCta />
        <Contact />
      </main>
    </>
  );
}
