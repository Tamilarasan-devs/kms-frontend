import Navbar from '../components/Navbar';
import ProductListing from '../components/ProductListing';
import Footer from '../components/Footer';
import MobileBottomBar from '../components/MobileBottomBar';
import FloatingWhatsApp from '../components/FloatingWhatsApp';

export default function CataloguePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9F8] pb-20 md:pb-0">
      <Navbar />
      <main className="flex-1">
        <ProductListing previewMode={false} />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileBottomBar />
    </div>
  );
}
