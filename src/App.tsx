import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import StarfieldBackground from './components/StarfieldBackground';
import Header from './components/Header';
import Footer from './components/Footer';
import Main from './pages/main'; 
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';

function LayoutWithNav({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col">
      <StarfieldBackground />
      <Header />
      <main className="relative z-10 flex-1">{children}
        
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Route for main landing page (uses its own footer inside main.tsx) */}
        <Route
          path="/"
          element={
            <div className="relative min-h-screen overflow-hidden flex flex-col">
              <StarfieldBackground />
              <Main />
            </div>
          }
        />

        {/* All other routes include Header and Footer */}
        <Route
          path="/home"
          element={
            <LayoutWithNav>
              <Home />
            </LayoutWithNav>
          }
        />
        <Route
          path="/about"
          element={
            <LayoutWithNav>
              <About />
            </LayoutWithNav>
          }
        />
        <Route
          path="/services"
          element={
            <LayoutWithNav>
              <Services />
            </LayoutWithNav>
          }
        />
        <Route
          path="/contact"
          element={
            <LayoutWithNav>
              <Contact />
            </LayoutWithNav>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
