import Nav from "./components/Nav/Nav";
import Banner from "./components/Banner/Banner";
import Slider from "./components/Slider/Slider";
import Products from "./components/Products/Products";
import Features from "./components/Features/Features";
import { firstSliderData, secondSliderData } from "./data/siteData";

function App() {
  return (
    <>
      <Nav />
      <main>
        <Banner />
        <Slider slides={firstSliderData} />
        <Products />
        <Features />
        <Slider slides={secondSliderData} />
      </main>
      <footer className="bg-dark text-white text-center py-4">
        <p className="mb-0">تمام حقوق برای فروشگاه پوشاکینو محفوظ است.</p>
      </footer>
    </>
  );
}
export default App;
