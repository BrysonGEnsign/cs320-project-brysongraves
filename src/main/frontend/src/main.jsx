// src/main.jsx

import './index.css';
import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import SignIn    from './Componets/SignIn.jsx';
import App       from './Componets/App.jsx';
import Navbar    from './Componets/Navbar.jsx';
import AlbumPage from './Componets/AlbumPage.jsx';
import Upload    from './Componets/Upload.jsx';

// ─── Remove these old imports related to the JSON config/auth:
// import { signIn, signOut, getCurrentUser } from 'aws-amplify/auth';
// import config from './amplifyconfiguration.json';

// ─── Instead, import Amplify and the auto-generated aws-exports.js
import Amplify from 'aws-amplify';
import awsExports from './aws-exports';

// ─── Keep your withAuthenticator wrapper if you still want Upload protected:
import { withAuthenticator } from '@aws-amplify/ui-react';
import { API } from 'aws-amplify';

// ─── NOW configure Amplify with the CORRECT file:
Amplify.configure(awsExports);

const SecureUpload = withAuthenticator(Upload);

// In your Upload component or where you handle the photo upload
const savePhotoToDatabase = async (photoDetails) => {
    try {
        const response = await API.post('PhotoAPI', '/photos', {
            body: {
                id: photoDetails.id,
                url: photoDetails.url,
                title: photoDetails.title,
                userId: user.username, // from Cognito user
                timestamp: new Date().toISOString()
            }
        });
        return response;
    } catch (error) {
        console.error('Error saving photo to database:', error);
        throw error;
    }
};

// For deletion
const deletePhotoFromDatabase = async (photoId) => {
    try {
        await API.del('PhotoAPI', `/photos/${photoId}`);
    } catch (error) {
        console.error('Error deleting photo:', error);
        throw error;
    }
};

function AppRouter() {
    const [uploadedPhotos, setUploadedPhotos] = useState([]);
    const [user, setUser] = useState(null);

    // ─── Keep your existing useEffect exactly as it was:
    useEffect(() => {
        async function fetchUser() {
            try {
                const userData = await getCurrentUser();  // <-- If you still need Auth here
                setUser(userData);
            } catch {
                setUser(null);
            }
        }
        fetchUser();
    }, []);

    const handleAddPhoto = (photo) => {
        setUploadedPhotos((prev) => [...prev, photo]);
    };

    const handleDeletePhoto = (targetPhoto) => {
        setUploadedPhotos((prev) =>
            prev.filter((p) => p.id !== targetPhoto.id)
        );
    };

    return (
        <StrictMode>
            <BrowserRouter>
                <Navbar />

                {/* Push content below Navbar */}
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
                            element={
                                <SecureUpload
                                    onAddPhoto={handleAddPhoto}
                                    user={user}
                                />
                            }
                        />

                        <Route path="/signin" element={<SignIn />} />
                    </Routes>
                </div>
            </BrowserRouter>
        </StrictMode>
    );
}

createRoot(document.getElementById('root')).render(<AppRouter />);