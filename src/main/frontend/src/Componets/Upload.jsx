// src/Componets/Upload.jsx

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Upload({ onAddPhoto, user }) {
    const [file, setFile] = useState(null);
    const [photoName, setPhotoName] = useState('');
    const [albumName, setAlbumName] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // Only letters a–z and numbers 0–9
    const isAlphanumeric = (str) => /^[a-zA-Z0-9]+$/.test(str);

    // Only .jpg / .jpeg / .png
    const isValidFileType = (file) => {
        if (!file || !file.name) return false;
        const ext = file.name.split('.').pop().toLowerCase();
        return ext === 'jpg' || ext === 'jpeg' || ext === 'png';
    };

    const handleFileUpload = (e) => {
        const chosenFile = e.target.files[0];
        setFile(chosenFile);
        setError('');
    };

    const handleUpload = () => {
        // 1) Ensure a file is selected
        if (!file) {
            setError('Please choose a photo file.');
            return;
        }

        // 2) Ensure both names are nonempty
        if (!photoName || !albumName) {
            setError('Photo Name and Album Name are required.');
            return;
        }

        // 3) Validate both fields contain only letters/numbers
        if (!isAlphanumeric(photoName)) {
            setError('Photo Name may only contain letters (a–z) and numbers (0–9).');
            return;
        }
        if (!isAlphanumeric(albumName)) {
            setError('Album Name may only contain letters (a–z) and numbers (0–9).');
            return;
        }

        // 4) Validate file extension
        if (!isValidFileType(file)) {
            setError('Only .jpg and .png files are allowed.');
            return;
        }

        // If validation passes, clear any existing error
        setError('');

        // Build the newPhoto object and pass it up
        const newPhoto = {
            src: URL.createObjectURL(file),
            name: photoName,
            album: albumName
        };

        onAddPhoto(newPhoto);
        navigate('/albums');
    };

    return (
        <div className="page">
            <h2>Upload a Star Photo</h2>

            <input
                type="file"
                accept=".jpg,.jpeg,.png"
                onChange={handleFileUpload}
                disabled={false}
            />

            <input
                type="text"
                placeholder="Photo Name"
                value={photoName}
                onChange={(e) => {
                    setPhotoName(e.target.value);
                    setError('');
                }}
            />

            <input
                type="text"
                placeholder="Album Name"
                value={albumName}
                onChange={(e) => {
                    setAlbumName(e.target.value);
                    setError('');
                }}
            />

            {error && <p style={{ color: 'red' }}>{error}</p>}

            <button onClick={handleUpload}>Upload</button>
        </div>
    );
}
