import { AvailableRestuarants } from "./AvailableRestaurants/AvailableRestuarants";
import { Footer } from "./Footer/Footer";
import { Header } from "./Header/Header";
import "./styles.css";

export function App() {
  return (
    <>
      <Header />
      <main>
        <AvailableRestuarants />
      </main>
      <Footer />
    </>
  );
}

export default App;