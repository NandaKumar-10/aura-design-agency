import Contact from "@/components/Contact";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col items-center justify-start pt-24">
        <Contact />
      </main>
      <Footer />
    </>
  );
}
