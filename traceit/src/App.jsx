
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Report from "./pages/Report";
import Explore from "./pages/Explore";
import Footer from "./pages/Footer";

function App() {
    return (
        <div>
            <Header />

            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />
                <Route path="/report" element={<Report />} />
                <Route path="/explore" element={<Explore />} />
            </Routes>
            <Footer/>
        </div>
    );
}

export default App;
