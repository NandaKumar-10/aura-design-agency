export default function Services() {
  const services = [
    {
      title: "Brand Identity",
      description: "Crafting memorable brands that resonate with your audience and stand the test of time.",
      icon: "✨",
    },
    {
      title: "UI/UX Design",
      description: "Intuitive, user-centric interfaces that combine beautiful aesthetics with seamless functionality.",
      icon: "🎨",
    },
    {
      title: "Web Development",
      description: "High-performance websites built with cutting-edge technologies like Next.js and Tailwind.",
      icon: "⚡",
    },
    {
      title: "Motion Graphics",
      description: "Engaging animations and micro-interactions that bring your digital products to life.",
      icon: "🎬",
    },
  ];

  return (
    <section id="services" className="w-full py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-4">Our Expertise</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold">What we do best.</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-8 rounded-3xl glass border border-border hover:border-primary/30 transition-all duration-500 group hover:-translate-y-2 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center text-3xl mb-6 border border-border group-hover:scale-110 transition-transform duration-500">
                  {service.icon}
                </div>
                <h4 className="text-2xl font-bold mb-4">{service.title}</h4>
                <p className="text-foreground/60 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
