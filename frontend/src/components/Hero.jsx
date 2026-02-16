import { ChevronDown } from 'lucide-react';

export const Hero = () => {
  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="inicio" 
      data-testid="hero-section"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1733601375731-72c78e9fd421?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxhZnJvLWNvbG9tYmlhbiUyMGNoYW1wZXRhJTIwZGFuY2VycyUyMGVuZXJnZXRpYyUyMGZlc3RpdmFsJTIwY3Jvd2R8ZW58MHx8fHwxNzcxMjY2NzExfDA&ixlib=rb-4.1.0&q=85')`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--foreground)]/70 via-[var(--foreground)]/50 to-[var(--foreground)]/80" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-[var(--primary)] rounded-full opacity-60 blur-xl animate-float" />
      <div className="absolute bottom-40 right-10 w-32 h-32 bg-[var(--secondary)] rounded-full opacity-40 blur-2xl animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-[var(--accent)] rounded-full opacity-50 blur-xl animate-float" style={{ animationDelay: '2s' }} />

      {/* Content */}
      <div className="relative z-10 container-festival text-center px-4">
        {/* Logo / Title */}
        <div className="mb-6 animate-fade-in-up">
          <h1 
            data-testid="hero-title"
            className="font-['Titan_One'] text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-white uppercase leading-none tracking-tight"
          >
            <span className="text-[var(--primary)]">Champeta</span>
            <br />
            <span className="text-[var(--secondary)]">AfroFest</span>
          </h1>
        </div>

        {/* Tagline */}
        <p 
          data-testid="hero-tagline"
          className="font-['Space_Grotesk'] text-lg sm:text-xl md:text-2xl text-white/90 mb-4 animate-fade-in-up"
          style={{ animationDelay: '0.2s' }}
        >
          El festival de la champeta más grande del Caribe
        </p>

        {/* Date */}
        <div 
          data-testid="hero-date"
          className="inline-block mb-8 animate-fade-in-up"
          style={{ animationDelay: '0.3s' }}
        >
          <span className="px-6 py-3 bg-[var(--accent)] text-white font-['Titan_One'] text-xl md:text-2xl uppercase tracking-wider border-2 border-white rounded-xl">
            Next Version in 2026
          </span>
        </div>

        {/* Location */}
        <p 
          data-testid="hero-location"
          className="text-white/80 text-base md:text-lg mb-10 animate-fade-in-up"
          style={{ animationDelay: '0.4s' }}
        >
          📍 Cartagena de Indias, Colombia
        </p>

        {/* CTAs */}
        <div 
          className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up"
          style={{ animationDelay: '0.5s' }}
        >
          <a
            href="#entradas"
            onClick={(e) => scrollToSection(e, '#entradas')}
            data-testid="hero-cta-tickets"
            className="px-8 py-4 bg-[var(--primary)] text-[var(--foreground)] font-bold uppercase tracking-wider border-2 border-[var(--foreground)] pico-shadow rounded-xl text-lg hover:bg-[var(--primary)]/90 transition-colors"
          >
            Comprar Entradas
          </a>
          <a
            href="#sobre"
            onClick={(e) => scrollToSection(e, '#sobre')}
            data-testid="hero-cta-about"
            className="px-8 py-4 bg-transparent text-white font-bold uppercase tracking-wider border-2 border-white rounded-xl text-lg hover:bg-white/10 transition-colors"
          >
            Conoce el Festival
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a
          href="#sobre"
          onClick={(e) => scrollToSection(e, '#sobre')}
          data-testid="hero-scroll-indicator"
          className="flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-6 h-6" />
        </a>
      </div>
    </section>
  );
};
