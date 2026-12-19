import Navbar from '../components/Navbar';
import CatalogueCoverSheet from '../components/CatalogueCoverSheet';
import ProductListing from '../components/ProductListing';
import Footer from '../components/Footer';
import MobileBottomBar from '../components/MobileBottomBar';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9F8] pb-20 md:pb-0">
      <Navbar />
      <main className="flex-1">
        <CatalogueCoverSheet />
        <ProductListing previewMode />
      </main>
      <Footer />
      <MobileBottomBar />
    </div>
  );
}
