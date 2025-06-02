import './index.css';
import {StrictMode, useEffect, useState} from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import SignIn    from './Componets/SignIn.jsx';
import App       from './Componets/App.jsx';
import Navbar    from './Componets/Navbar.jsx';
import AlbumPage from './Componets/AlbumPage.jsx';
import Upload    from './Componets/Upload.jsx';

import { Amplify } from 'aws-amplify';
import { signIn, signOut, getCurrentUser } from 'aws-amplify/auth';
import awsExports from './aws-exports';

import config      from './amplifyconfiguration.json';
import { withAuthenticator } from '@aws-amplify/ui-react';

Amplify.configure(config);
const SecureUpload = withAuthenticator(Upload);
function AppRouter() {
    const [uploadedPhotos, setUploadedPhotos] = useState([]);
    const [user, setUser] = useState(null);

    useEffect(() => {
        async function fetchUser() {
            try {
                const userData = await getCurrentUser();
                setUser(userData);
            } catch (error) {
                setUser(null);
            }
        }
        fetchUser();
    }, []);


    const handleAddPhoto = (photo) => {
        setUploadedPhotos((prev) => [...prev, photo]);
    };

    const handleDeletePhoto = (targetPhoto) => {
        setUploadedPhotos((prev) => prev.filter((p) => p.id !== targetPhoto.id));
    };

    return (
        <StrictMode>
            <BrowserRouter>
                <Navbar />
                <div style={{ paddingTop: '80px' }}>{/* pushes content below Navbar */ }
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