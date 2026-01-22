import Header from "./Header";
import Footer from "./Footer";

const PageLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F5F5F5]">
      <Header />
      <main className="pt-16 md:pt-20">{children}</main>
      <Footer />
    </div>
  );
};

export default PageLayout;
