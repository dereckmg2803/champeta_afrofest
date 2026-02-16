import { Music, Users, MapPin, Calendar } from 'lucide-react';

export const AboutFestival = () => {
  const features = [
    {
      icon: Music,
      title: 'Música en Vivo',
      description: 'Los mejores artistas de champeta y música afro-caribeña en un solo escenario.'
    },
    {
      icon: Users,
      title: 'Comunidad',
      description: 'Un espacio para conectar con amantes de la cultura y la música del Caribe.'
    },
    {
      icon: MapPin,
      title: 'Cartagena',
      description: 'En el corazón de la ciudad más caribeña de Colombia.'
    },
    {
      icon: Calendar,
      title: 'Dos Días',
      description: 'Un fin de semana lleno de ritmo, sabor y cultura africana.'
    }
  ];

  return (
    <section 
      id="sobre" 
      data-testid="about-section"
      className="py-20 md:py-32 relative overflow-hidden"
      style={{ backgroundColor: 'var(--background)' }}
    >
      {/* Decorative brush strokes */}
      <div className="absolute top-0 left-0 w-full h-4 bg-[var(--primary)]" />
      <div className="absolute top-4 left-0 w-full h-2 bg-[var(--secondary)]" />

      <div className="container-festival">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-[var(--primary)] text-[var(--foreground)] font-bold uppercase text-sm tracking-widest rounded-lg mb-4">
            Sobre el Festival
          </span>
          <h2 
            data-testid="about-title"
            className="font-['Titan_One'] text-4xl md:text-5xl lg:text-6xl uppercase text-[var(--foreground)] mb-6"
          >
            ¡La Champeta se Vive con <span className="text-[var(--accent)]">Imperio</span>!
          </h2>
          <p 
            data-testid="about-description"
            className="max-w-3xl mx-auto text-base md:text-lg text-[var(--foreground)]/80 leading-relaxed"
          >
            Champeta AfroFest es el encuentro más grande de la cultura afro-caribeña en Colombia. 
            Un festival que celebra nuestras raíces africanas a través de la música, el baile, 
            la gastronomía y la comunidad. Desde Cartagena para el mundo.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              data-testid={`about-feature-${index}`}
              className="group p-6 md:p-8 bg-white border-2 border-[var(--foreground)] rounded-2xl pico-shadow animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 mb-4 flex items-center justify-center bg-[var(--primary)] rounded-xl border-2 border-[var(--foreground)] group-hover:bg-[var(--secondary)] transition-colors">
                <feature.icon className="w-7 h-7 text-[var(--foreground)]" />
              </div>
              <h3 className="font-['Titan_One'] text-xl uppercase text-[var(--foreground)] mb-2">
                {feature.title}
              </h3>
              <p className="text-[var(--foreground)]/70 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <a
            href="#cultura"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#cultura')?.scrollIntoView({ behavior: 'smooth' });
            }}
            data-testid="about-cta"
            className="inline-block px-8 py-4 bg-[var(--accent)] text-white font-bold uppercase tracking-wider border-2 border-[var(--foreground)] pico-shadow rounded-xl hover:bg-[var(--accent)]/90 transition-colors"
          >
            Nuestra Historia
          </a>
        </div>
      </div>

      {/* Bottom decorative */}
      <div className="absolute bottom-2 left-0 w-full h-2 bg-[var(--secondary)]" />
      <div className="absolute bottom-0 left-0 w-full h-4 bg-[var(--primary)]" />
    </section>
  );
};
