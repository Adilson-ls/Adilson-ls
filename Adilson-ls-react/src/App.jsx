import { 
  Navbar, 
  Hero, 
  About, 
  Services, 
  Skills, 
  Projects, 
  Contact, 
  Footer 
} from './components';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}
