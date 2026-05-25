/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { LanguageThemeProvider, useLanguageTheme } from './components/LanguageThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import QrMenuDemo from './components/QrMenuDemo';
import Contact from './components/Contact';
import Footer from './components/Footer';

function MainAppContent() {
  const { dir } = useLanguageTheme();

  return (
    <div style={{ direction: dir }} className="relative">
      {/* Background grain texture for high-fidelity startup layout */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.015] z-50 bg-repeat bg-[url('data:image/svg+xml;utf8,<svg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22><filter id=%22noise%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/></svg>')] bg-[size:120px_120px]" />

      {/* Main Structural Layout Modules */}
      <Navbar />
      
      <main className="relative">
        <Hero />
        <About />
        <Services />
        <QrMenuDemo />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageThemeProvider>
      <MainAppContent />
    </LanguageThemeProvider>
  );
}
