import { Link } from 'react-router-dom';

export default function Main() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="text-center animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Welcome to Stellar
          </h1>
          <p className="text-gray-300 text-xl md:text-2xl mb-12">
            Explore the universe from your web browser!
          </p>
          <Link
            to="/home"
            className="inline-block px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold text-lg rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/50"
          >
            Explore
          </Link>
        </div>
      </div>

      <footer className="py-8 text-center">
        <p className="text-gray-400 text-sm mb-2">
          © Stellar A new space exploration platform. All rights reserved.
        </p>
        <Link to="/" className="text-orange-500 hover:text-orange-400 font-semibold text-sm transition-colors">
          Stellar
        </Link>
      </footer>
    </div>
  );
}
