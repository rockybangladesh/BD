import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutBook from './components/AboutBook';
import Highlights from './components/Highlights';
import ChapterPreview from './components/ChapterPreview';
import Newsletter from './components/Newsletter';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Author from './components/Author';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="font-sans text-gray-800 antialiased selection:bg-secondary selection:text-white">
      <Header />
      <main>
        <Hero />
        <AboutBook />
        <Highlights />
        <ChapterPreview />
        <Newsletter />
        <Stats />
        <Testimonials />
        <Features />
        <Pricing />
        <Author />
      </main>
      <Footer />
    </div>
  );
}