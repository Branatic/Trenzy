import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Products from "@/components/Products";

const Shop = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <Products />
      </main>
      <Footer />
    </div>
  );
};

export default Shop;
