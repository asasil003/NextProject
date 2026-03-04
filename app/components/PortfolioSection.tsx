'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'web-development',
      image: 'https://images.unsplash.com/photo-1460925895917-adf4e566c039?w=500&h=500&fit=crop',
      description: 'Modern e-commerce platform with real-time analytics',
    },
    {
      id: 2,
      title: 'Mobile App Design',
      category: 'ui-ux',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=500&fit=crop',
      description: 'Beautiful mobile app interface for fitness tracking',
    },
    {
      id: 3,
      title: 'Brand Identity',
      category: 'branding',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=500&fit=crop',
      description: 'Complete branding package for tech startup',
    },
    {
      id: 4,
      title: 'SaaS Dashboard',
      category: 'web-development',
      image: 'https://images.unsplash.com/photo-1579321294055-72a80edc013d?w=500&h=500&fit=crop',
      description: 'Comprehensive SaaS admin dashboard',
    },
    {
      id: 5,
      title: 'Marketing Campaign',
      category: 'branding',
      image: 'https://images.unsplash.com/photo-1533857671128-ad82c99e75d5?w=500&h=500&fit=crop',
      description: 'Multi-channel marketing campaign design',
    },
    {
      id: 6,
      title: 'Web Design System',
      category: 'ui-ux',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&h=500&fit=crop',
      description: 'Comprehensive design system and component library',
    },
  ];

  const categories = [
    { value: 'all', label: 'All Projects' },
    { value: 'ui-ux', label: 'UI/UX Design' },
    { value: 'web-development', label: 'Web Development' },
    { value: 'branding', label: 'Branding' },
  ];

  const filteredProjects =
    selectedCategory === 'all'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Portfolio
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Showcase of our latest projects and creative work
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16 animate-slide-in-up">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                selectedCategory === category.value
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-purple-300'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-2xl animate-slide-in-up hover-scale"
              style={{
                animationDelay: `${index * 0.05}s`,
              }}
            >
              {/* Image Container */}
              <div className="relative h-80 overflow-hidden bg-gray-200">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-200 text-sm">{project.description}</p>
                </div>
              </div>

              {/* Title (visible by default) */}
              <div className="p-6 bg-white">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-purple-600 font-semibold capitalize">
                  {project.category.replace('-', ' ')}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-16 animate-slide-in-up">
          <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-xl transition-all hover:scale-105">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
}
