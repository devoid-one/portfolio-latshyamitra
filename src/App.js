import { Routes, Route } from "react-router-dom";
import Header from "./components/common/Header";
import Index from "./pages/Index";
import Work from "./pages/Work";
import Footer from "./components/common/Footer";
import Contact from "./pages/Contact";

function App() {
  return (
    <>
      <Header/>
        <Routes>
          <Route path="/" element={<Index/>}/>
          <Route path="/work" element={<Work/>}/>
          <Route path="/contact" element={<Contact/>}/>
        </Routes>
        <Footer/>
    </>
  );
}

export default App;
