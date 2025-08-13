import React from 'react';
//import Link from 'next/link';

export default function Hero() {
  return (
    <section className="text-center py-20 bg-white">
      <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
        Your trusted world wide
        <br />
        <span className="text-indigo-400">investment firm</span>
      </h1>
      <p className="text-gray-500 max-w-2xl mx-auto mb-8">
        KKR offers solutions across alternative assets—real estate, private credit, private equity and infrastructure—delivering deep expertise, rigorous research and disciplined execution worldwide.
      </p>
      <div className="flex flex-col md:flex-row justify-center gap-4">
        <button className="bg-indigo-400 text-white px-8 py-3 rounded-full font-semibold shadow hover:bg-indigo-500 transition">
          Start investing today <span className="ml-2">↗</span>
        </button>
        <button className="bg-white border border-gray-200 px-8 py-3 rounded-full font-semibold shadow hover:bg-gray-100 transition flex items-center justify-center">
          View our story <span className="ml-2">▶</span>
        </button>
      </div>
    </section>
  );
}