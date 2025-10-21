import { Mail, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <div className="min-h-screen pt-20 pb-8 px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Have questions about our space exploration platform? We'd love to hear from you!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 text-center hover:bg-white/10 hover:border-orange-400/50 transition-all duration-300">
            <div className="inline-flex p-4 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full mb-4">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-white font-semibold text-xl mb-3">Email</h3>
            <a href="mailto:stellar@gmail.com" className="text-gray-300 hover:text-orange-400 transition-colors text-lg">
              stellar@gmail.com
            </a>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 text-center hover:bg-white/10 hover:border-teal-400/50 transition-all duration-300">
            <div className="inline-flex p-4 bg-gradient-to-br from-teal-500 to-green-500 rounded-full mb-4">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-white font-semibold text-xl mb-3">Location</h3>
            <p className="text-gray-300 text-lg">Nashik, India</p>
          </div>
        </div>
      </div>
    </div>
  );
}
