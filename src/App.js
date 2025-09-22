import React, { useState, useEffect } from 'react';
import Header from './Components/Header';
import Hero from './Components/Hero';
import About from './Components/About';
import Projects from './Components/Project';
import Contact from './Components/Contact';
import Footer from './Components/Footer';
import { portfolioData } from './data/PortifolioData';

function App() {
    const [activeSection, setActiveSection] = useState('home');
    const [isVisible, setIsVisible] = useState({});

    // Intersection Observer for animations
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    setIsVisible(prev => ({
                        ...prev,
                        [entry.target.id]: entry.isIntersecting
                    }));
                });
            },
            { threshold: 0.3 }
        );

        const sections = document.querySelectorAll('section[id]');
        sections.forEach((section) => observer.observe(section));

        return () => sections.forEach((section) => observer.unobserve(section));
    }, []);

    const scrollToSection = (sectionId) => {
        document.getElementById(sectionId)?.scrollIntoView({
            behavior: 'smooth'
        });
        setActiveSection(sectionId);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
            <Header activeSection={activeSection} scrollToSection={scrollToSection}/>
            <Hero data={portfolioData.personal} scrollToSection={scrollToSection}/>
            <About data={portfolioData} isVisible={isVisible.about}/>
            <Projects data={portfolioData.projects} isVisible={isVisible.projects}/>
            <Contact data={portfolioData.personal} isVisible={isVisible.contact}/>
            <Footer data={portfolioData.personal}/>
        </div>
    );
}

export default App;