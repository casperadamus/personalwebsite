import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Photos from './pages/Photos';
import { BlogIndex, BlogPost } from './pages/Blog';

function initialTheme() {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch (e) { /* storage unavailable */ }
  return 'dark';
}

const TITLES = {
  '/': 'Casper Adamus',
  '/about': 'about — Casper Adamus',
  '/projects': 'projects — Casper Adamus',
  '/contact': 'contact — Casper Adamus',
  '/blog': 'blog — Casper Adamus',
  '/photos': 'photos — Casper Adamus',
};

function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const key = pathname.startsWith('/blog') ? '/blog' : pathname;
    document.title = TITLES[key] || TITLES['/'];
  }, [pathname]);
  return null;
}

function App() {
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('theme', theme); } catch (e) { /* ignore */ }
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <Router>
      <RouteEffects />
      <div className="shell">
        <Sidebar />
        <div className="main">
          <Navbar theme={theme} toggleTheme={toggleTheme} />
          <main className="content column">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/blog" element={<BlogIndex />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/photos" element={<Photos />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;
