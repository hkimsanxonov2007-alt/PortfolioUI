import Content from "./companents/Content";
import Footer from "./companents/Footer";
import Navbar from "./companents/Navbar";
import Header from "./pages/Header";
import Main from "./pages/Main";
import Main2 from "./pages/Main2";

function App() {
  return (
    <div>
      <Navbar />
      <Content />
      {/* <Header />
      <Main />
      <Main2 /> */}
      <Footer />
    </div>
  );
}
export default App;
