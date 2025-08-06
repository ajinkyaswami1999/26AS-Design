'use client';

import { useState, useEffect } from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    position: 'CEO, Tech Innovations',
    text: '26AS Design Studio transformed our office space into a modern, functional workplace that truly reflects our company culture.',
    rating: 5
  },
  {
    name: 'Michael Chen',
    position: 'Homeowner',
    text: 'The team delivered beyond our expectations. Our new home is a perfect blend of contemporary design and practical living.',
    rating: 5
  },
  {
    name: 'Lisa Rodriguez',
    position: 'Hotel Manager',
    text: 'Working with 26AS was seamless. They understood our vision and created a space that our guests absolutely love.',
    rating: 5
  }
];

export default function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-light mb-16 tracking-wide text-yellow-400">
          Client Reviews
        </h2>
        
        <div className="relative h-64 overflow-hidden">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-500 ${
                index === currentTestimonial ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="flex justify-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current text-yellow-400" />
                ))}
              </div>
              <p className="text-xl md:text-2xl font-light mb-8 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div>
                <h4 className="font-medium text-lg">{testimonial.name}</h4>
                <p className="text-gray-400">{testimonial.position}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex justify-center space-x-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                index === currentTestimonial ? 'bg-white' : 'bg-gray-600'
              }`}
              onClick={() => setCurrentTestimonial(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}