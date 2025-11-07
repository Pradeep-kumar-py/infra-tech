'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  const categories = ['All', 'Roads & Highways', 'Bridges', 'Commercial Buildings', 'Residential', 'Industrial', 'Public Infrastructure'];
  const statuses = ['All', 'Planning', 'In Progress', 'Completed', 'Bidding Open'];

  const projects = [
    {
      id: 1,
      title: 'Metropolitan Highway Extension',
      category: 'Roads & Highways',
      status: 'Bidding Open',
      location: 'California, USA',
      budget: '$45M - $52M',
      duration: '18 months',
      description: 'Major highway extension project connecting metropolitan areas with advanced safety features and sustainable materials.',
      image: '🛣️',
      deadline: 'Dec 15, 2024',
      completionRate: null,
      contractor: null,
    },
    {
      id: 2,
      title: 'Downtown Commercial Complex',
      category: 'Commercial Buildings',
      status: 'In Progress',
      location: 'New York, USA',
      budget: '$120M',
      duration: '24 months',
      description: 'State-of-the-art 45-story commercial tower with mixed-use retail spaces and modern office facilities.',
      image: '🏢',
      deadline: null,
      completionRate: 65,
      contractor: 'BuildCorp International',
    },
    {
      id: 3,
      title: 'River Crossing Bridge',
      category: 'Bridges',
      status: 'Planning',
      location: 'Oregon, USA',
      budget: '$85M - $95M',
      duration: '30 months',
      description: 'Modern suspension bridge design for high-traffic river crossing with pedestrian and cycling lanes.',
      image: '🌉',
      deadline: 'Jan 30, 2025',
      completionRate: null,
      contractor: null,
    },
    {
      id: 4,
      title: 'Luxury Residential Estate',
      category: 'Residential',
      status: 'Bidding Open',
      location: 'Florida, USA',
      budget: '$28M - $32M',
      duration: '12 months',
      description: '150-unit luxury residential complex with amenities including pool, gym, and smart home features.',
      image: '🏘️',
      deadline: 'Nov 20, 2024',
      completionRate: null,
      contractor: null,
    },
    {
      id: 5,
      title: 'Advanced Manufacturing Plant',
      category: 'Industrial',
      status: 'In Progress',
      location: 'Texas, USA',
      budget: '$180M',
      duration: '20 months',
      description: 'Cutting-edge manufacturing facility with automated systems and green building certifications.',
      image: '🏭',
      deadline: null,
      completionRate: 45,
      contractor: 'Industrial Build Solutions',
    },
    {
      id: 6,
      title: 'City Center Renovation',
      category: 'Public Infrastructure',
      status: 'Completed',
      location: 'Washington, USA',
      budget: '$35M',
      duration: '14 months',
      description: 'Complete renovation of historic city center including streetscapes, utilities, and public spaces.',
      image: '🏛️',
      deadline: null,
      completionRate: 100,
      contractor: 'Heritage Builders LLC',
    },
    {
      id: 7,
      title: 'Suburban Housing Development',
      category: 'Residential',
      status: 'Planning',
      location: 'Arizona, USA',
      budget: '$42M - $48M',
      duration: '16 months',
      description: '200-home sustainable community development with parks, schools, and retail amenities.',
      image: '🏡',
      deadline: 'Feb 10, 2025',
      completionRate: null,
      contractor: null,
    },
    {
      id: 8,
      title: 'International Airport Terminal',
      category: 'Public Infrastructure',
      status: 'Bidding Open',
      location: 'Illinois, USA',
      budget: '$320M - $350M',
      duration: '36 months',
      description: 'New international terminal with modern passenger facilities and sustainable design elements.',
      image: '✈️',
      deadline: 'Dec 1, 2024',
      completionRate: null,
      contractor: null,
    },
    {
      id: 9,
      title: 'Tech Campus Phase 2',
      category: 'Commercial Buildings',
      status: 'In Progress',
      location: 'California, USA',
      budget: '$95M',
      duration: '18 months',
      description: 'Expansion of tech campus with collaborative workspaces, cafeterias, and recreational facilities.',
      image: '🏢',
      deadline: null,
      completionRate: 30,
      contractor: 'Modern Space Builders',
    },
  ];

  const filteredProjects = projects.filter(project => {
    const categoryMatch = selectedCategory === 'All' || project.category === selectedCategory;
    const statusMatch = selectedStatus === 'All' || project.status === selectedStatus;
    return categoryMatch && statusMatch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Planning':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Bidding Open':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-linear-to-r from-blue-600 to-blue-800 text-white">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="container mx-auto px-4 py-20 md:py-28 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Explore Infrastructure <span className="text-blue-200">Projects</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Discover opportunities to bid on major infrastructure and construction projects across the nation
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/contact" 
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg"
              >
                Submit a Bid
              </Link>
              <Link 
                href="/services" 
                className="bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-600 transition-all border-2 border-white/30"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="rgb(249, 250, 251)"/>
          </svg>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-8 bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center max-w-5xl mx-auto">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-1">1,200+</div>
              <div className="text-gray-600 text-sm">Active Projects</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-1">$8.5B+</div>
              <div className="text-gray-600 text-sm">Total Value</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-1">500+</div>
              <div className="text-gray-600 text-sm">Contractors</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600 mb-1">98%</div>
              <div className="text-gray-600 text-sm">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Category Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Filter by Category
                </label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        selectedCategory === category
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Status Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Filter by Status
                </label>
                <div className="flex flex-wrap gap-2">
                  {statuses.map((status) => (
                    <button
                      key={status}
                      onClick={() => setSelectedStatus(status)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        selectedStatus === status
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                Showing <span className="font-semibold text-gray-900">{filteredProjects.length}</span> projects
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-20 container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 overflow-hidden"
              >
                {/* Project Image/Icon */}
                <div className="bg-linear-to-br from-blue-500 to-blue-600 h-48 flex items-center justify-center text-8xl">
                  {project.image}
                </div>

                {/* Project Content */}
                <div className="p-6">
                  {/* Status Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                    <span className="text-sm text-gray-500">{project.category}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Project Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-700">
                      <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>{project.location}</span>
                    </div>

                    <div className="flex items-center text-sm text-gray-700">
                      <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="font-semibold">{project.budget}</span>
                    </div>

                    <div className="flex items-center text-sm text-gray-700">
                      <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{project.duration}</span>
                    </div>

                    {project.deadline && (
                      <div className="flex items-center text-sm text-red-600 font-medium">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>Deadline: {project.deadline}</span>
                      </div>
                    )}

                    {project.contractor && (
                      <div className="flex items-center text-sm text-gray-700">
                        <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        <span className="truncate">{project.contractor}</span>
                      </div>
                    )}
                  </div>

                  {/* Progress Bar (for In Progress projects) */}
                  {project.completionRate !== null && (
                    <div className="mb-4">
                      <div className="flex justify-between text-xs text-gray-600 mb-1">
                        <span>Progress</span>
                        <span className="font-semibold">{project.completionRate}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all"
                          style={{ width: `${project.completionRate}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  {/* Action Button */}
                  <div className="pt-4 border-t border-gray-100">
                    {project.status === 'Bidding Open' ? (
                      <Link
                        href="/contact"
                        className="block w-full bg-blue-600 text-white text-center px-4 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all"
                      >
                        Submit Proposal
                      </Link>
                    ) : project.status === 'Planning' ? (
                      <Link
                        href="/contact"
                        className="block w-full bg-purple-600 text-white text-center px-4 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-all"
                      >
                        Express Interest
                      </Link>
                    ) : (
                      <button className="block w-full bg-gray-100 text-gray-700 text-center px-4 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-all">
                        View Details
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-linear-to-r from-blue-600 to-blue-800 rounded-2xl p-12 text-center text-white shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Have a Project to Post?
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Connect with qualified contractors and builders for your infrastructure needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/contact" 
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg"
              >
                Post Your Project
              </Link>
              <Link 
                href="/about" 
                className="bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-600 transition-all border-2 border-white/30"
              >
                Learn How It Works
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why List Your Project With Us?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The most trusted platform for infrastructure project connections
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Verified Professionals</h3>
              <p className="text-gray-600">
                All contractors and builders are thoroughly vetted and verified for quality and reliability
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Fast Matching</h3>
              <p className="text-gray-600">
                Get matched with qualified contractors within 48 hours of posting your project
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Transparent Process</h3>
              <p className="text-gray-600">
                Track your project from bidding to completion with our transparent management system
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
