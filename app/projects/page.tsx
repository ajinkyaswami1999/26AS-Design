'use client';

import { useEffect, useRef } from 'react';
import Navigation from '@/components/Navigation';
import SocialMedia from '@/components/SocialMedia';
import Footer from '@/components/Footer';

const allProjects = [
  {
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
    title: 'Modern Villa Residence',
    category: 'Residential',
    location: 'California',
    year: '2024',
    description: 'A stunning contemporary villa featuring clean lines and sustainable materials.'
  },
  {
    image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg',
    title: 'Corporate Headquarters',
    category: 'Commercial',
    location: 'New York',
    year: '2023',
    description: 'State-of-the-art office building designed for maximum productivity and wellness.'
  },
  {
    image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg',
    title: 'Luxury Penthouse',
    category: 'Residential',
    location: 'Miami',
    year: '2024',
    description: 'High-end apartment with panoramic city views and premium finishes.'
  },
  {
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
    title: 'Business Complex',
    category: 'Commercial',
    location: 'Chicago',
    year: '2023',
    description: 'Multi-use development combining retail, office, and hospitality spaces.'
  },
  {
    image: 'https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg',
    title: 'Eco-Friendly Home',
    category: 'Residential',
    location: 'Portland',
    year: '2024',
    description: 'Sustainable family home with solar panels and natural materials.'
  },
  {
    image: 'https://images.pexels.com/photos/323772/pexels-photo-323772.jpeg',
    title: 'Urban Loft',
    category: 'Residential',
    location: 'Brooklyn',
    year: '2023',
    description: 'Industrial-style loft conversion in a historic brick building.'
  }
];

export default function Projects() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = gridRef.current?.querySelectorAll('.fade-in');
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navigation />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-black to-gray-900">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-light mb-6 tracking-wide text-yellow-400">
              Our Projects
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Explore our portfolio of innovative architectural designs that push the boundaries of modern living and working spaces.
            </p>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-20 bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {allProjects.map((project, index) => (
                <div
                  key={index}
                  className="project-card fade-in bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-yellow-400/20 hover:border-yellow-400/40 transition-all duration-300"
                  style={{ transitionDelay: `${index * 0.1}s` }}
                >
                  <div className="aspect-video bg-gray-200 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-sm text-gray-400 mb-2 tracking-wide">
                      {project.category} • {project.location} • {project.year}
                    </div>
                    <h3 className="text-xl font-medium mb-3 text-white">{project.title}</h3>
                    <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                      {project.description}
                    </p>
                    <button className="text-sm font-medium tracking-wide text-yellow-400 hover:text-yellow-300 hover:underline transition-colors">
                      View Details →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SocialMedia />
      <Footer />
    </>
  );
}