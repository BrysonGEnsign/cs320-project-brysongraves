import React, { useState, useEffect } from 'react';
import { useAuthenticator } from '@aws-amplify/ui-react';
import { del } from '@aws-amplify/api';
import Upload from './Upload';
import './Album.css';

const AlbumPage = () => {
    const [photos, setPhotos] = useState([
        {
            id: '1',
            url: '/assets/Stars1.png',
            title: 'Star Field 1'
        },
        {
            id: '2',
            url: '/assets/Stars2.png',
            title: 'Star Field 2'
        },
        {
            id: '3',
            url: '/assets/Stars3.png',
            title: 'Star Field 3'
        }
    ]);

    const user = { username: 'test-user' }; // temp dummy value

    const deletePhotoFromDatabase = async (photoId) => {
        try {
            await del('PhotoAPI', `/photos/${photoId}`);
        } catch (error) {
            console.error('Error deleting photo:', error);
            throw error;
        }
    };

    const handleAddPhoto = (newPhoto) => {
        // Keep only the base photos (first 3) and add the new photo
        const basePhotos = photos.slice(0, 3);
        setPhotos([...basePhotos, newPhoto]);
    };

    const handleDeletePhoto = async (photoId) => {
        try {
            // Don't allow deletion of base photos
            if (photoId === '1' || photoId === '2' || photoId === '3') {
                return;
            }

            // Delete from database
            await deletePhotoFromDatabase(photoId);

            // Update local state
            setPhotos(prevPhotos => prevPhotos.filter(photo => photo.id !== photoId));
        } catch (error) {
            console.error('Error deleting photo:', error);
        }
    };

    return (
        <div className="album-page">
            <h1>My Photo Album</h1>
            <Upload onAddPhoto={handleAddPhoto} user={user} />
            <div className="album-grid">
                {photos.map((photo) => (
                    <div key={photo.id} className="album-card">
                        <img
                            src={photo.url}
                            alt={photo.title}
                            className="album-photo"
                        />
                        <span className="album-name">{photo.title}</span>
                        {photo.id !== '1' && photo.id !== '2' && photo.id !== '3' && (
                            <button
                                onClick={() => handleDeletePhoto(photo.id)}
                                className="delete-button"
                            >
                                Delete
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AlbumPage;