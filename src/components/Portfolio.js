import Image from "next/image";

export default function Portfolio() {
  const projects = [
    {
      title: "Fintech Dashboard",
      category: "UI/UX Design",
      image: "/fintechdash.png",
      gradient: "from-indigo-500 via-purple-500 to-pink-500",
    },
    {
      title: "E-Commerce Experience",
      category: "Web Development",
      image: "/ecomm.jpg",
      gradient: "from-cyan-400 via-blue-500 to-indigo-600",
    },
    {
      title: "Crypto Wallet App",
      category: "Mobile Design",
      image: "/wallet.png",
      gradient: "from-fuchsia-500 via-rose-500 to-orange-500",
    },
  ];

  return (
    <section id="portfolio" className="w-full py-24 relative z-10 bg-foreground/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-4">Selected Work</h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold">Featured Projects.</h3>
          </div>
          <a href="#" className="mt-8 md:mt-0 group flex items-center space-x-2 text-primary hover:text-foreground transition-colors">
            <span className="font-semibold tracking-wide">View All Projects</span>
            <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden mb-6">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  priority={index === 0}
                  className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/20 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <span className="px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white font-medium backdrop-blur-md">
                    View Case Study
                  </span>
                </div>
              </div>
              <h4 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h4>
              <p className="text-foreground/50">{project.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}