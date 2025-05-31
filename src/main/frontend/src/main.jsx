import './index.css';
import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import SignIn    from './Componets/SignIn.jsx';
import App       from './Componets/App.jsx';
import Navbar    from './Componets/Navbar.jsx';
import AlbumPage from './Componets/AlbumPage.jsx';
import Upload    from './Componets/Upload.jsx';

import { Amplify } from 'aws-amplify';
import config      from './amplifyconfiguration.json';

Amplify.configure(config);

function AppRouter() {
    // We no longer track a `user`—only the uploadedPhotos array
    const [uploadedPhotos, setUploadedPhotos] = useState([]);

    const handleAddPhoto = (photo) => {
        setUploadedPhotos((prev) => [...prev, photo]);
    };

    const handleDeletePhoto = (targetPhoto) => {
        setUploadedPhotos((prev) => prev.filter((p) => p !== targetPhoto));
    };

    return (
        <StrictMode>
            <BrowserRouter>
                <Navbar />
                {/* Add some padding so content isn’t hidden behind the navbar */}
                <div style={{ paddingTop: '80px' }}>
                    <Routes>
                        <Route path="/" element={<App />} />

                        <Route
                            path="/albums"
                            element={
                                <AlbumPage
                                    uploadedPhotos={uploadedPhotos}
                                    onDeletePhoto={handleDeletePhoto}
                                />
                            }
                        />

                        <Route
                            path="/upload"
                            element={<Upload onAddPhoto={handleAddPhoto} />}
                        />

                        <Route path="/signin" element={<SignIn />} />
                    </Routes>
                </div>
            </BrowserRouter>
        </StrictMode>
    );
}

createRoot(document.getElementById('root')).render(<AppRouter />);
