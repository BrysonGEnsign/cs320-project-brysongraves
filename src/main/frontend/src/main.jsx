// main.jsx
import './index.css';
import { StrictMode, useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from './config';
import SignIn from './Componets/SignIn.jsx';
import App from './Componets/App.jsx';
import Navbar from './Componets/Navbar.jsx';
import AlbumPage from './Componets/AlbumPage.jsx';
import Upload from './Componets/Upload.jsx';

import { Amplify } from 'aws-amplify';
import config from './amplifyconfiguration.json';

Amplify.configure(config);

function AppRouter() {
    const [uploadedPhotos, setUploadedPhotos] = useState([]);

    // Fetch all photos on mount
    useEffect(() => {
        const fetchPhotos = async () => {
            try {
                const res = await axios.get(`${API_URL}/photos`);
                setUploadedPhotos(res.data.map(photo => ({
                    id: photo.id,
                    name: photo.name,
                    album: photo.album,
                    src: photo.url,
                    createdAt: photo.createdAt,
                })));
            } catch (err) {
                console.error('Failed to fetch photos:', err);
            }
        };
        fetchPhotos();
    }, []);

    const handleAddPhoto = (photo) => {
        setUploadedPhotos((prev) => [...prev, photo]);
    };

    const handleDeletePhoto = (targetPhoto) => {
        setUploadedPhotos((prev) => prev.filter((p) => p.id !== targetPhoto.id));
        axios.delete(`${API_URL}/photos/${targetPhoto.id}`).catch(err => {
            console.error('Delete failed:', err);
        });
    };

    const handleUpdatePhotoName = (index, newName) => {
        const photo = uploadedPhotos[index];
        if (!photo || !photo.id) return;

        // Optimistically update UI
        setUploadedPhotos((prev) =>
            prev.map((p, i) => i === index ? { ...p, name: newName } : p)
        );

        // Send PUT to backend
        axios.put(`${API_URL}/photos/${photo.id}`, {
            name: newName
        }).catch(err => {
            console.error('Update failed:', err);
        });
    };

    return (
        <StrictMode>
            <BrowserRouter>
                <Navbar />
                {/* Add some top padding so the content isn't hidden behind the navbar */}
                <div style={{ paddingTop: '80px' }}>
                    <Routes>
                        <Route path="/" element={<App />} />

                        <Route
                            path="/albums"
                            element={
                                <AlbumPage
                                    uploadedPhotos={uploadedPhotos}
                                    onDeletePhoto={handleDeletePhoto}
                                    // <-- 3) pass the new callback down here:
                                    onUpdatePhotoName={handleUpdatePhotoName}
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
