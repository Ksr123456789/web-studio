import React from 'react';
import { Check, ArrowRight, Mail } from 'lucide-react';
import { services } from '../data/resources';
import { Link } from 'react-router-dom';

const Services = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 font-poppins mb-4">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Beyond curating resources, we offer personalized services to help you succeed in your web development journey. 
            From beginners taking their first steps to experienced developers looking to level up.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              <div className="p-8">
                {/* Icon */}
                <div className="text-4xl mb-4">{service.icon}</div>
                
                {/* Title */}
                <h3 className="text-2xl font-bold text-slate-900 font-poppins mb-4">
                  {service.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm">
                      <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                {/* CTA Button */}
                <Link
                  to="/contact"
                  className="inline-flex items-center w-full justify-center px-6 py-3 bg-cyan-500 text-white font-medium rounded-lg hover:bg-cyan-600 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2"
                >
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose Our Services */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900 font-poppins mb-4">
              Why Choose Our Services?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We understand the challenges developers face because we've been there. Our personalized approach 
              ensures you get exactly what you need to succeed.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Personalized Approach</h3>
              <p className="text-gray-600 text-sm">
                Every service is tailored to your specific goals, experience level, and learning style.
              </p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Fast Results</h3>
              <p className="text-gray-600 text-sm">
                Our proven methodologies help you achieve your goals faster with less trial and error.
              </p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-full mb-4">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Ongoing Support</h3>
              <p className="text-gray-600 text-sm">
                We're with you every step of the way, providing guidance and support as you grow.
              </p>
            </div>
          </div>
        </div>

        {/* Process Section */}
        <div className="bg-slate-900 rounded-xl text-white p-8 mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold font-poppins mb-4">
              How It Works
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Getting started with our services is simple. We've streamlined the process to get you 
              up and running as quickly as possible.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: 1, title: 'Contact Us', description: 'Reach out via our contact form or email' },
              { step: 2, title: 'Consultation', description: 'We discuss your goals and requirements' },
              { step: 3, title: 'Custom Plan', description: 'We create a personalized action plan' },
              { step: 4, title: 'Get Results', description: 'Start achieving your development goals' }
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-cyan-500 rounded-full text-white font-bold mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-300 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-cyan-50 rounded-xl p-8">
          <h2 className="text-3xl font-bold text-slate-900 font-poppins mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Let's discuss how we can help you achieve your web development goals. 
            Get in touch today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-3 bg-cyan-500 text-white font-medium rounded-lg hover:bg-cyan-600 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2"
            >
              <Mail className="mr-2 h-5 w-5" />
              Contact Us
            </Link>
            <Link
              to="/explore"
              className="inline-flex items-center px-8 py-3 border-2 border-cyan-500 text-cyan-500 font-medium rounded-lg hover:bg-cyan-500 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2"
            >
              Explore Resources First
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;