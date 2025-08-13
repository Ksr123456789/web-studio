import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Wrench, Palette, Users, Star, Zap, Heart } from 'lucide-react';
import { categories, weeklyPicks } from '../data/resources';

const Home = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const categoryIcons = {
    learn: BookOpen,
    tools: Wrench,
    templates: Palette,
    communities: Users
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold font-poppins mb-6 leading-tight">
              Your Central Hub for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Web Development
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
              Learn, explore tools, find templates, and grow your web dev skills — all in one place.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/explore"
                className="inline-flex items-center px-8 py-4 bg-cyan-500 text-white font-medium rounded-lg hover:bg-cyan-600 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-900"
              >
                Explore Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <button
                onClick={() => scrollToSection('why-web-studio')}
                className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-medium rounded-lg hover:bg-white hover:text-slate-900 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-900"
              >
                See How It Works
              </button>
            </div>
          </div>
          
          {/* Abstract decoration */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 font-poppins mb-4">
              Discover by Category
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Browse our carefully curated collection of resources organized by what you need most.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => {
              const IconComponent = categoryIcons[category.id];
              return (
                <Link
                  key={category.id}
                  to={`/explore?category=${category.id}`}
                  className="group bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-cyan-100 rounded-full mb-4 group-hover:bg-cyan-500 transition-colors duration-300">
                      <IconComponent className="h-8 w-8 text-cyan-500 group-hover:text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 font-poppins mb-2 group-hover:text-cyan-600 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Weekly Picks */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 font-poppins mb-4">
              This Week's Top Picks
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Hand-selected resources that are trending and highly recommended by the community.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {weeklyPicks.map((pick, index) => (
              <div
                key={index}
                className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Star className="h-5 w-5 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium text-gray-600">Top Pick</span>
                    </div>
                    <span className="text-xs text-gray-500">#{index + 1}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 font-poppins mb-2">
                    {pick.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {pick.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">
                      Source: <span className="font-medium">{pick.source}</span>
                    </span>
                    <a
                      href={pick.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-cyan-500 hover:text-cyan-600 font-medium text-sm transition-colors"
                    >
                      Visit
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Web Studio */}
      <section id="why-web-studio" className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 font-poppins mb-4">
              Why Choose Web Studio?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're more than just a resource directory. We're your partner in web development success.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
                <Zap className="h-8 w-8 text-green-500" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 font-poppins mb-3">
                Curated Quality
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Every resource is hand-picked and tested by our team of experienced developers. 
                No more wasting time on outdated or low-quality content.
              </p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
                <Star className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 font-poppins mb-3">
                Always Fresh
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Our collection is continuously updated with the latest tools, frameworks, and best practices. 
                Stay ahead of the curve with trending technologies.
              </p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-6">
                <Heart className="h-8 w-8 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 font-poppins mb-3">
                For Everyone
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Whether you're a complete beginner or a seasoned professional, our organized 
                categories and difficulty levels help you find exactly what you need.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-poppins mb-4">
            Ready to Level Up Your Web Development?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of developers who trust Web Studio for their learning and development needs.
          </p>
          <Link
            to="/explore"
            className="inline-flex items-center px-8 py-4 bg-cyan-500 text-white font-medium rounded-lg hover:bg-cyan-600 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            Start Exploring
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;