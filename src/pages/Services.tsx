import { ExternalLink, Globe, Map, Telescope } from 'lucide-react';

export default function Services() {
  return (
    <div className="min-h-screen pt-20 pb-8 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-10 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Our Services</h1>
          <p className="text-gray-300 text-base max-w-2xl mx-auto">
            Explore the universe through our innovative tools and immersive experiences
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:bg-white/10 hover:border-orange-400/50 transition-all duration-300 hover:scale-105">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">3D Solar System</h2>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Experience our solar system in stunning 3D. Explore planets, moons, and celestial bodies with interactive models
              that bring space to life right in your browser.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:bg-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg">
                <Telescope className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">VR Experience</h2>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Immerse yourself in virtual reality tours of space. Walk on planets, float through asteroid fields, and witness
              cosmic phenomena up close.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-teal-500/10 backdrop-blur-sm border border-cyan-400/30 rounded-xl p-6 hover:scale-[1.02] transition-all duration-300 shadow-lg hover:shadow-cyan-400/20">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg">
              <Map className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white mb-3">StarMap - Your Guide to the Cosmos</h2>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Navigate the night sky with our interactive StarMap. This powerful constellation guide helps you identify stars,
                planets, and constellations in real-time. Whether you're a beginner or an experienced stargazer, our VR-enabled
                StarMap provides detailed information about celestial objects, their mythology, and how to locate them from
                anywhere on Earth.
              </p>
              <ul className="space-y-1.5 mb-4 text-gray-300 text-sm">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
                  Interactive constellation mapping with real-time positioning
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
                  VR mode for immersive celestial navigation
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
                  Detailed information about stars, planets, and deep-sky objects
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
                  Educational content and mythology behind constellations
                </li>
              </ul>
              <a
                href="/www/star.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold text-sm rounded-full hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105"
              >
                Launch StarMap
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
