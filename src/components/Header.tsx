import { Button } from "@/components/ui/button";
import logo from "@/assets/spring-life-header-logo.png";
import { Menu } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <img src={logo} alt="Spring Life Health & Wellness" className="h-12 w-auto mix-blend-multiply dark:mix-blend-normal dark:brightness-0 dark:invert" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a 
              href="/services" 
              className={`transition-colors ${
                isActive('/services') 
                  ? 'text-accent font-semibold' 
                  : 'text-foreground hover:text-primary'
              }`}
            >
              Services
            </a>
            <a 
              href="/about" 
              className={`transition-colors ${
                isActive('/about') 
                  ? 'text-accent font-semibold' 
                  : 'text-foreground hover:text-primary'
              }`}
            >
              About Us
            </a>
            <a 
              href="/providers" 
              className={`transition-colors ${
                isActive('/providers') 
                  ? 'text-accent font-semibold' 
                  : 'text-foreground hover:text-primary'
              }`}
            >
              Providers
            </a>
            <a 
              href="/location" 
              className={`transition-colors ${
                isActive('/location') 
                  ? 'text-accent font-semibold' 
                  : 'text-foreground hover:text-primary'
              }`}
            >
              Location
            </a>
            <a 
              href="/faq" 
              className={`transition-colors ${
                isActive('/faq') 
                  ? 'text-accent font-semibold' 
                  : 'text-foreground hover:text-primary'
              }`}
            >
              FAQ
            </a>
            <a 
              href="/contact" 
              className={`transition-colors ${
                isActive('/contact') 
                  ? 'text-accent font-semibold' 
                  : 'text-foreground hover:text-primary'
              }`}
            >
              Contact
            </a>
            <Link to="/book-appointment">
              <Button variant="hero" size="lg">
                Book Appointment
              </Button>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <Menu className="h-6 w-6 text-foreground" />
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 flex flex-col gap-4 pb-4 animate-fade-in">
            <a
              href="/services"
              className={`transition-colors ${
                isActive('/services') 
                  ? 'text-accent font-semibold' 
                  : 'text-foreground hover:text-primary'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </a>
            <a
              href="/about"
              className={`transition-colors ${
                isActive('/about') 
                  ? 'text-accent font-semibold' 
                  : 'text-foreground hover:text-primary'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              About Us
            </a>
            <a
              href="/providers"
              className={`transition-colors ${
                isActive('/providers') 
                  ? 'text-accent font-semibold' 
                  : 'text-foreground hover:text-primary'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Providers
            </a>
            <a
              href="/location"
              className={`transition-colors ${
                isActive('/location') 
                  ? 'text-accent font-semibold' 
                  : 'text-foreground hover:text-primary'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Location
            </a>
            <a
              href="/faq"
              className={`transition-colors ${
                isActive('/faq') 
                  ? 'text-accent font-semibold' 
                  : 'text-foreground hover:text-primary'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              FAQ
            </a>
            <a
              href="/contact"
              className={`transition-colors ${
                isActive('/contact') 
                  ? 'text-accent font-semibold' 
                  : 'text-foreground hover:text-primary'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </a>
            <Link to="/book-appointment" onClick={() => setIsMenuOpen(false)}>
              <Button variant="hero" size="lg" className="w-full">
                Book Appointment
              </Button>
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
