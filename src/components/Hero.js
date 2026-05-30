import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full mix-blend-screen filter blur-[128px] opacity-30 animate-float"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary rounded-full mix-blend-screen filter blur-[128px] opacity-30 animate-float" style={{ animationDelay: "2s" }}></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-border rounded-full"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-border rounded-full"></div>

      <div className="container relative z-10 mx-auto px-6 md:px-12 text-center flex flex-col items-center">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-border bg-surface/50 backdrop-blur-md mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          <span className="text-sm font-medium text-foreground/80">Available for new projects</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight mb-4 leading-[1.1] animate-slide-up">
          Aura Design Agency
        </h1>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-8 leading-[1.1] animate-slide-up" style={{ animationDelay: "0.1s" }}>
          Crafting digital <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary">
            experiences that wow.
          </span>
        </h2>

        <p className="max-w-2xl text-lg md:text-xl text-foreground/60 mb-12 animate-slide-up" style={{ animationDelay: "0.2s" }}>
          We are a premium design agency specializing in modern aesthetics, fluid animations, and unforgettable user journeys.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 animate-slide-up" style={{ animationDelay: "0.4s" }}>
          <Link
            href="/portfolio"
            className="px-8 py-4 rounded-full bg-foreground text-background font-semibold hover:scale-105 transition-transform duration-300"
          >
            View Our Work
          </Link>
          <Link
            href="/contact"
            className="px-8 py-4 rounded-full border border-border text-foreground font-semibold hover:bg-surface-hover transition-colors duration-300"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  );
}
