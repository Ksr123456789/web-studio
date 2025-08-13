export const categories = [
  { id: 'learn', name: 'Learn', icon: '📚', description: 'Courses, tutorials, and educational content' },
  { id: 'tools', name: 'Tools', icon: '🛠️', description: 'Development tools and utilities' },
  { id: 'templates', name: 'Templates', icon: '🎨', description: 'Ready-to-use templates and components' },
  { id: 'communities', name: 'Communities', icon: '👥', description: 'Developer communities and forums' }
];

export const resources = [
  // Learn Category
  {
    id: 1,
    title: 'Learn Web Development',
    description: 'Comprehensive web development learning guide with structured tutorials and examples.',
    category: 'learn',
    difficulty: 'beginner',
    price: 'free',
    url: 'https://developer.mozilla.org/en-US/docs/Learn',
    source: 'MDN Web Docs',
    tags: ['HTML', 'CSS', 'JavaScript', 'Fundamentals']
  },
  {
    id: 2,
    title: 'The Odin Project',
    description: 'Open source curriculum for learning full-stack web development with hands-on projects.',
    category: 'learn',
    difficulty: 'beginner',
    price: 'free',
    url: 'https://www.theodinproject.com/',
    source: 'The Odin Project',
    tags: ['Full-Stack', 'Projects', 'Community']
  },
  {
    id: 3,
    title: 'Full JavaScript Course 2025',
    description: 'Complete JavaScript course covering ES6+, DOM manipulation, and modern frameworks.',
    category: 'learn',
    difficulty: 'intermediate',
    price: 'free',
    url: 'https://youtu.be/jS4aFq5-91M',
    source: 'freeCodeCamp YouTube',
    tags: ['JavaScript', 'ES6+', 'Video Course']
  },
  {
    id: 4,
    title: 'Responsive Web Design Course',
    description: 'Learn to create responsive websites that work on all devices using modern CSS techniques.',
    category: 'learn',
    difficulty: 'beginner',
    price: 'free',
    url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/',
    source: 'FreeCodeCamp',
    tags: ['CSS', 'Responsive', 'Mobile-First']
  },

  // Tools Category
  {
    id: 5,
    title: 'Color Palette Generator',
    description: 'Generate beautiful color palettes for your web projects with one click.',
    category: 'tools',
    difficulty: 'beginner',
    price: 'free',
    url: 'https://coolors.co/',
    source: 'Coolors',
    tags: ['Design', 'Colors', 'UI']
  },
  {
    id: 6,
    title: 'Responsive Design Checker',
    description: 'Check how your website looks on different devices and screen sizes.',
    category: 'tools',
    difficulty: 'beginner',
    price: 'free',
    url: 'http://ami.responsivedesign.is/',
    source: 'Am I Responsive?',
    tags: ['Testing', 'Responsive', 'Preview']
  },
  {
    id: 7,
    title: 'Code Sandbox',
    description: 'Online code editor for rapid web development with live preview and collaboration.',
    category: 'tools',
    difficulty: 'intermediate',
    price: 'freemium',
    url: 'https://codesandbox.io/',
    source: 'CodeSandbox',
    tags: ['IDE', 'Collaboration', 'Prototyping']
  },
  {
    id: 8,
    title: 'Can I Use',
    description: 'Browser support tables for modern web technologies and features.',
    category: 'tools',
    difficulty: 'intermediate',
    price: 'free',
    url: 'https://caniuse.com/',
    source: 'Can I Use',
    tags: ['Compatibility', 'Browser Support', 'Reference']
  },

  // Templates Category
  {
    id: 9,
    title: 'Tailwind Components',
    description: 'Ready-to-use Tailwind CSS components and blocks for faster development.',
    category: 'templates',
    difficulty: 'beginner',
    price: 'free',
    url: 'https://tailblocks.cc/',
    source: 'Tailblocks',
    tags: ['Tailwind', 'Components', 'UI Blocks']
  },
  {
    id: 10,
    title: 'HTML5Up Templates',
    description: 'Responsive HTML5 and CSS3 site templates with modern design.',
    category: 'templates',
    difficulty: 'beginner',
    price: 'free',
    url: 'https://html5up.net/',
    source: 'HTML5Up',
    tags: ['HTML5', 'CSS3', 'Responsive']
  },
  {
    id: 11,
    title: 'Next.js Boilerplate',
    description: 'Production-ready Next.js templates for various use cases and industries.',
    category: 'templates',
    difficulty: 'advanced',
    price: 'free',
    url: 'https://vercel.com/templates',
    source: 'Vercel',
    tags: ['Next.js', 'React', 'Full-Stack']
  },
  {
    id: 12,
    title: 'Shadcn/ui Components',
    description: 'Beautiful and accessible React components built with Radix UI and Tailwind CSS.',
    category: 'templates',
    difficulty: 'intermediate',
    price: 'free',
    url: 'https://ui.shadcn.com/',
    source: 'Shadcn/ui',
    tags: ['React', 'Components', 'Accessibility']
  },

  // Communities Category
  {
    id: 13,
    title: 'Dev.to',
    description: 'A community of developers sharing articles, tutorials, and discussions.',
    category: 'communities',
    difficulty: 'beginner',
    price: 'free',
    url: 'https://dev.to/',
    source: 'Dev Community',
    tags: ['Articles', 'Community', 'Learning']
  },
  {
    id: 14,
    title: 'Hashnode',
    description: 'Blogging platform for developers with built-in community features.',
    category: 'communities',
    difficulty: 'beginner',
    price: 'free',
    url: 'https://hashnode.com/',
    source: 'Hashnode',
    tags: ['Blogging', 'Networking', 'Publishing']
  },
  {
    id: 15,
    title: 'Indie Hackers',
    description: 'Community for entrepreneurs and makers building profitable online businesses.',
    category: 'communities',
    difficulty: 'intermediate',
    price: 'free',
    url: 'https://www.indiehackers.com/',
    source: 'Indie Hackers',
    tags: ['Entrepreneurship', 'Business', 'Networking']
  },
  {
    id: 16,
    title: 'Frontend Mentor',
    description: 'Improve your frontend skills by building real projects with community feedback.',
    category: 'communities',
    difficulty: 'intermediate',
    price: 'freemium',
    url: 'https://www.frontendmentor.io/',
    source: 'Frontend Mentor',
    tags: ['Challenges', 'Practice', 'Feedback']
  }
];

export const weeklyPicks = [
  {
    title: 'Responsive Web Design Course',
    description: 'Master responsive design principles',
    source: 'FreeCodeCamp',
    url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/'
  },
  {
    title: 'Frontend Mentor Challenges',
    description: 'Practice with real-world projects',
    source: 'Frontend Mentor',
    url: 'https://www.frontendmentor.io/challenges'
  },
  {
    title: 'JavaScript 30',
    description: '30 vanilla JavaScript projects in 30 days',
    source: 'Wes Bos',
    url: 'https://javascript30.com/'
  }
];

export const blogPosts = [
  {
    id: 1,
    title: 'Best Free Hosting Platforms for Developers in 2025',
    excerpt: 'Discover the top free hosting solutions perfect for your next project, from static sites to full-stack applications.',
    image: 'https://images.pexels.com/photos/177598/pexels-photo-177598.jpeg?auto=compress&cs=tinysrgb&w=400',
    readTime: '8 min read',
    date: '2024-12-15'
  },
  {
    id: 2,
    title: "Beginner's Guide to Deploying with Vercel",
    excerpt: 'Learn how to deploy your React, Next.js, and static websites with Vercel in minutes.',
    image: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=400',
    readTime: '6 min read',
    date: '2024-12-10'
  },
  {
    id: 3,
    title: '10 Must-Have Chrome Extensions for Developers',
    excerpt: 'Boost your productivity with these essential Chrome extensions every web developer should use.',
    image: 'https://images.pexels.com/photos/374074/pexels-photo-374074.jpeg?auto=compress&cs=tinysrgb&w=400',
    readTime: '5 min read',
    date: '2024-12-05'
  },
  {
    id: 4,
    title: 'Modern CSS Grid Layout Techniques',
    excerpt: 'Master CSS Grid with practical examples and learn to create complex layouts with ease.',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400',
    readTime: '10 min read',
    date: '2024-11-28'
  }
];

export const services = [
  {
    title: 'Website Starter Pack',
    description: 'Get help setting up your first website with free tools and hosting. Perfect for beginners who want to get online quickly.',
    features: ['Domain setup guidance', 'Free hosting recommendations', 'Basic SEO setup', 'Mobile-responsive design'],
    icon: '🚀'
  },
  {
    title: 'Custom Learning Roadmaps',
    description: 'We guide you through web development learning paths with curated resources tailored to your goals and experience level.',
    features: ['Personalized curriculum', 'Progress tracking', 'Resource recommendations', 'Community support'],
    icon: '🗺️'
  },
  {
    title: 'Resource & Tool Recommendations',
    description: 'Find the best tools for your specific web development needs. From design to deployment, we help you choose the right stack.',
    features: ['Tool comparisons', 'Cost-benefit analysis', 'Setup assistance', 'Best practices guide'],
    icon: '🔧'
  }
];