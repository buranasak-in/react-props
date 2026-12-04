import "./App.css";
import { Header } from "./components/header";
import { MainContent } from "./components/mainContent";
import { ProductSection } from "./components/ProductSection";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <ProductSection />
      <Footer />
    </div>
  );
}

export default App;
