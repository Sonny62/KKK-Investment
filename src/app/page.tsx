import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import CardSection from '../components/CardSection';
import '../styles/globals.css'; // Adjust path if needed

export default function Home() {
  return (
    <div className="min-h-screen bg-white bg-green-500">
      <Header />
      <Hero />
      <CardSection />
    </div>
  );
}