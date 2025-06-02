// Upload.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Upload({ onAddPhoto }) {
    const [file, setFile] = useState(null);
    const [photoName, setPhotoName] = useState('');
    const [albumName, setAlbumName] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // Only allow JPEG and PNG
    const allowedTypes = ['image/jpeg', 'image/png'];

    // Helper to check for any whitespace in a string
    const hasSpace = (str) => /\s/.test(str);

    // Handle file selection
    const handleFileChange = (e) => {
        setError('');
        const selected = e.target.files[0];
        if (!selected) {
            setFile(null);
            return;
        }

        // Check MIME type
        if (!allowedTypes.includes(selected.type)) {
            setError('❌ Listen, I need A JPEG OR PNG, not whatever that was.');
            setFile(null);
        } else {
            setError('');
            setFile(selected);
        }
    };

    // Upload handler
    const handleUpload = () => {
        // Basic form validation
        if (!file || !photoName.trim() || !albumName.trim()) {
            setError('❌ All fields (photo, name, and album) are required.');
            return;
        }

        // Disallow any spaces in photoName or albumName
        if (hasSpace(photoName) || hasSpace(albumName)) {
            setError('❌ Names cannot contain spaces.');
            return;
        }

        // Final type check (extra safety)
        if (!allowedTypes.includes(file.type)) {
            setError('❌ Only PNG or JPEG images are allowed.');
            return;
        }

        // Create a local URL for preview and pass to parent
        const newPhoto = {
            src: URL.createObjectURL(file),
            name: photoName,    // no trim because we already validated no spaces
            album: albumName
        };

        onAddPhoto(newPhoto);
        navigate('/albums');
    };

    // Determine if the Upload button should be disabled
    const isUploadDisabled =
        !file ||
        !photoName.trim() ||
        !albumName.trim() ||
        hasSpace(photoName) ||
        hasSpace(albumName);

    return (
        <div className="page upload-page">
            <h2>Upload a Star Photo</h2>

            <div className="form-group">
                <label htmlFor="photoName">Photo Name:</label>
                <input
                    id="photoName"
                    type="text"
                    value={photoName}
                    onChange={(e) => {
                        setError('');
                        setPhotoName(e.target.value);
                    }}
                    placeholder="Enter a title for this photo"
                />
                {hasSpace(photoName) && (
                    <p className="error-text">❌ Photo name cannot contain spaces.</p>
                )}
            </div>

            <div className="form-group">
                <label htmlFor="albumName">Album Name:</label>
                <input
                    id="albumName"
                    type="text"
                    value={albumName}
                    onChange={(e) => {
                        setError('');
                        setAlbumName(e.target.value);
                    }}
                    placeholder="Enter the album name"
                />
                {hasSpace(albumName) && (
                    <p className="error-text">❌ Album name cannot contain spaces.</p>
                )}
            </div>

            <div className="form-group">
                <label htmlFor="fileInput">Choose Image (PNG or JPEG only):</label>
                <input
                    id="fileInput"
                    type="file"
                    accept="image/png, image/jpeg"
                    onChange={handleFileChange}
                />
            </div>

            {error && <p className="error-text">{error}</p>}

            <button
                className="btn-upload"
                onClick={handleUpload}
                disabled={isUploadDisabled}
            >
                Upload
            </button>
        </div>
    );
}
