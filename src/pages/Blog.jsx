import React from 'react';
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';
import { blogPosts } from '../data/resources';

const Blog = () => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 font-poppins mb-4">
            Blog & Guides
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            In-depth articles, tutorials, and guides to help you stay updated with the latest 
            in web development. From beginner tips to advanced techniques.
          </p>
        </div>

        {/* Featured Article */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-12 hover:shadow-md transition-shadow duration-300">
          <div className="md:flex">
            <div className="md:w-1/2">
              <img
                src={blogPosts[0].image}
                alt={blogPosts[0].title}
                className="h-64 w-full object-cover md:h-full"
              />
            </div>
            <div className="md:w-1/2 p-8 flex flex-col justify-center">
              <div className="flex items-center text-sm text-gray-500 mb-3">
                <span className="bg-cyan-100 text-cyan-800 px-2 py-1 rounded-md text-xs font-medium mr-3">
                  Featured
                </span>
                <Calendar className="h-4 w-4 mr-1" />
                <span>{formatDate(blogPosts[0].date)}</span>
                <span className="mx-2">•</span>
                <Clock className="h-4 w-4 mr-1" />
                <span>{blogPosts[0].readTime}</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 font-poppins mb-4">
                {blogPosts[0].title}
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {blogPosts[0].excerpt}
              </p>
              <button className="inline-flex items-center text-cyan-500 hover:text-cyan-600 font-medium transition-colors group">
                Read More
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 font-poppins mb-6">
            Latest Articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>{formatDate(post.date)}</span>
                    <span className="mx-2">•</span>
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{post.readTime}</span>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-slate-900 font-poppins mb-3 group-hover:text-cyan-600 transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <button className="inline-flex items-center text-cyan-500 hover:text-cyan-600 font-medium text-sm transition-colors group/btn">
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-slate-900 rounded-xl text-white p-8 text-center">
          <div className="max-w-2xl mx-auto">
            <BookOpen className="h-12 w-12 text-cyan-400 mx-auto mb-4" />
            <h2 className="text-3xl font-bold font-poppins mb-4">
              Stay Updated
            </h2>
            <p className="text-gray-300 mb-6">
              Subscribe to our newsletter to get the latest articles, tutorials, and web development 
              resources delivered straight to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-600 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-cyan-500 text-white font-medium rounded-lg hover:bg-cyan-600 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-900"
              >
                Subscribe
              </button>
            </form>
            <p className="text-gray-400 text-sm mt-4">
              No spam, unsubscribe at any time. We respect your privacy.
            </p>
          </div>
        </div>

        {/* Tags Section */}
        <div className="mt-12">
          <h3 className="text-xl font-semibold text-slate-900 font-poppins mb-4">
            Popular Topics
          </h3>
          <div className="flex flex-wrap gap-2">
            {[
              'JavaScript', 'React', 'CSS', 'HTML', 'Node.js', 'TypeScript', 
              'Web Design', 'Frontend', 'Backend', 'Full Stack', 'DevOps', 'Performance'
            ].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm text-gray-700 hover:border-cyan-500 hover:text-cyan-600 cursor-pointer transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;