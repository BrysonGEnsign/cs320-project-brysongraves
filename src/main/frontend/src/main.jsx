import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SignIn from './Componets/SignIn.jsx';
import './index.css';
import App from './Componets/App.jsx';
import AlbumPage from "./Componets/AlbumPage.jsx";
import Navbar from "./Componets/Navbar.jsx";
import { Amplify } from 'aws-amplify';
import config from './amplifyconfiguration.json';

Amplify.configure(config);
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/AlbumPage" element={<AlbumPage />} />
                <Route path="/signin" element={<SignIn />} />
                {/* Yo dawg this is where you put more pages ya hear? */}
            </Routes>
        </BrowserRouter>
    </StrictMode>
);
