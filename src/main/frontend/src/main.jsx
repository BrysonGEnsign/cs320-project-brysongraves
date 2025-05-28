import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import AlbumPage from "./AlbumPage.jsx";
import Navbar from "./Navbar.jsx";

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/AlbumPage" element={<AlbumPage />} />
                {/* Yo dawg this is where you put more pages ya hear? */}
            </Routes>
        </BrowserRouter>
    </StrictMode>
);
