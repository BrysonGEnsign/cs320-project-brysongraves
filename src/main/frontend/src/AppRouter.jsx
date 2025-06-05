// src/AppRouter.jsx
import React from 'react';
import { StrictMode } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './Componets/Navbar.jsx';
import App from './Componets/App.jsx';               // your existing landing page
import AlbumPage from './Componets/AlbumPage.jsx';   // the new “text-only” list/edit page
import Upload from './Componets/Upload.jsx';         // the new “text-only” create page
import SignIn from './Componets/SignIn.jsx';         // unchanged

export default function AppRouter() {
    return (
        <StrictMode>
            <BrowserRouter>
                <Navbar />

                {/* add top padding so content isn’t hidden under Navbar */}
                <div style={{ paddingTop: '80px' }}>
                    <Routes>
                        {/* Landing page */}
                        <Route path="/" element={<App />} />

                        {/*
              AlbumPage no longer needs any props—
              it fetches/edits/deletes its own data internally.
            */}
                        <Route path="/albums" element={<AlbumPage />} />

                        {/*
               Upload no longer needs onAddPhoto;
               it does its own POST and then redirects to /albums
            */}
                        <Route path="/upload" element={<Upload />} />

                        <Route path="/signin" element={<SignIn />} />

                        {/* catch-all 404 */}
                        <Route
                            path="*"
                            element={
                                <div style={{ color: 'white', textAlign: 'center', marginTop: '2rem' }}>
                                    <h2>404 – Not Found</h2>
                                </div>
                            }
                        />
                    </Routes>
                </div>
            </BrowserRouter>
        </StrictMode>
    );
}
