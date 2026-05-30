import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-border bg-background/50 backdrop-blur-lg pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start mb-12">
          <div className="mb-8 md:mb-0 max-w-sm">
            <Link href="/" className="text-2xl font-display font-bold tracking-tighter mb-4 inline-block">
              Aura<span className="text-primary">.</span>
            </Link>
            <p className="text-foreground/60 leading-relaxed">
              Crafting premium digital experiences that blur the line between art and technology.
            </p>
          </div>

          <div className="flex space-x-12">
            <div className="flex flex-col space-y-4">
              <h4 className="font-semibold text-foreground">Agency</h4>
              <Link href="/services" className="text-sm text-foreground/60 hover:text-primary transition-colors">Services</Link>
              <Link href="/portfolio" className="text-sm text-foreground/60 hover:text-primary transition-colors">Work</Link>
              <Link href="/" className="text-sm text-foreground/60 hover:text-primary transition-colors">About Us</Link>
              <Link href="/contact" className="text-sm text-foreground/60 hover:text-primary transition-colors">Contact</Link>
            </div>

            <div className="flex flex-col space-y-4">
              <h4 className="font-semibold text-foreground">Social</h4>
              <a href="#" className="text-sm text-foreground/60 hover:text-primary transition-colors">Twitter</a>
              <a href="#" className="text-sm text-foreground/60 hover:text-primary transition-colors">Instagram</a>
              <a href="#" className="text-sm text-foreground/60 hover:text-primary transition-colors">Dribbble</a>
              <a href="#" className="text-sm text-foreground/60 hover:text-primary transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border text-sm text-foreground/40">
          <p>&copy; {new Date().getFullYear()} Aura Design Agency. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
