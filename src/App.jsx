import './App.css'
import Nav from "./components/Nav.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";
import {Routes, Route} from "react-router";
import Footer from "./components/Footer.jsx";

function App() {

  return (
    <>
      <Nav></Nav>



      <Routes>
        <Route path="/" element={ <Home />} />

        <Route path="*" element={ <NotFound />} />
      </Routes>

        <Footer></Footer>
    </>
  )
}

export default App
