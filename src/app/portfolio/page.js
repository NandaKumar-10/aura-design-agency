import Portfolio from "@/components/Portfolio";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col items-center justify-start pt-24">
        <Portfolio />
      </main>
      <Footer />
    </>
  );
}
