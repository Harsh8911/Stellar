export default function About() {
  const teamMembers = [
    'Harsh Gawali',
    'Bhavesh Duse',
    'Madhura Shirsath',
    'Ganesh Rodge',
    'Sanjivani Yadav',
    'Parag Patil',
  ];

  return (
    <div className="min-h-screen pt-20 pb-8 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-10 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold text-white text-center mb-6">
            About Us
          </h1>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 mb-6">
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              We are a dynamic team of six Computer Engineering students from Sandip Institute of Engineering and Management, Nashik,
              united by a shared passion for technology, innovation, and space exploration. As participants in the prestigious NASA
              Hackathon, we are developing a cutting-edge project that brings the Solar System, Stars, Planets, and Constellations
              to life through immersive 3D and Virtual Reality (VR) experiences.
            </p>
            <p className="text-gray-300 text-sm leading-relaxed">
              Our goal is to create an educational platform that transforms how people interact with space, making the vastness
              of the universe accessible and engaging.
            </p>
          </div>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold text-white text-center mb-6">Who we are</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {teamMembers.map((member, index) => (
              <div
                key={member}
                className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-sm border border-blue-400/30 rounded-lg p-4 text-center hover:scale-105 hover:shadow-lg hover:shadow-blue-400/20 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-white font-semibold text-sm">{member}</h3>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <h2 className="text-2xl font-bold text-white text-center mb-4">Our Vision</h2>
          <p className="text-gray-300 text-sm leading-relaxed text-center max-w-4xl mx-auto">
            Our mission is to inspire curiosity and provide an innovative, interactive way to explore space through technology.
            By leveraging 3D modeling and VR, we aim to give users an immersive, educational journey across the stars, planets,
            and constellations, making space exploration accessible and exciting for everyone.
          </p>
        </div>
      </div>
    </div>
  );
}
