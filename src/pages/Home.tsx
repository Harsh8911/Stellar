import { Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';

const celestialBodies = [
  {
    name: 'Sun',
    image: '/resources/sun.jpeg',
    description: 'The heart of our solar system',
  },
  {
    name: 'Earth',
    image: '/resources/earth.jpg',
    description: 'Our beautiful blue planet',
  },
  {
    name: 'Moon',
    image: '/resources/moon.jpg',
    description: "Earth's celestial companion",
  },
  {
    name: 'Jupiter',
    image: '/resources/jupitar.jpeg',
    description: 'The gas giant of our system',
  },
  {
    name: 'Mars',
    image: '/resources/mars.jpg',
    description: 'The red planet',
  },
  {
    name: 'Mercury',
    image: '/resources/mercury.jpg',
    description: 'Closest to the sun',
  },
  {
    name: 'Neptune',
    image: '/resources/neptune.jpg',
    description: 'The ice giant',
  },
  {
    name: 'Saturn',
    image: '/resources/saturn.jpeg',
    description: 'Lord of the rings',
  },
  {
    name: 'Uranus',
    image: '/resources/uranus.jpg',
    description: 'The tilted planet',
  },
  {
    name: 'Venus',
    image: '/resources/venus.jpg',
    description: 'The morning star',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen pt-20 pb-8 px-6">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text mb-3">
            EXPLORE THE COSMOS
          </h1>
          <p className="text-gray-300 text-base max-w-2xl mx-auto">
            Discover the wonders of our solar system through immersive 3D experiences
          </p>
        </div>

        {/* Planet Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          {celestialBodies.map((body, index) => (
            <a
              key={body.name}
              href={`/planets/${body.name.toLowerCase()}.html`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-3 hover:bg-white/10 hover:border-orange-400/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-400/20"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-square rounded-md overflow-hidden mb-2">
                <img
                  src={body.image}
                  alt={body.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="text-white font-semibold text-sm mb-0.5">{body.name}</h3>
              <p className="text-gray-400 text-xs">{body.description}</p>
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-sm rounded-full hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105"
          >
            <Rocket className="w-4 h-4" />
            Start Your Journey
          </Link>
        </div>
      </div>
    </div>
  );
}
