// src/Componets/Upload.jsx

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../config'; // VITE_API_URL

export default function Upload({ onAddPhoto }) {
    const [file, setFile] = useState(null);
    const [photoName, setPhotoName] = useState('');
    const [albumName, setAlbumName] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const isAlphanumeric = (str) => /^[a-zA-Z0-9]+$/.test(str);
    const isValidFileType = (file) => {
        if (!file || !file.name) return false;
        const ext = file.name.split('.').pop().toLowerCase();
        return ext === 'jpg' || ext === 'jpeg' || ext === 'png';
    };

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
        setError('');
    };

    const handleUpload = () => {
        // 1) Validate
        if (!file) {
            setError('Please choose a photo file.');
            return;
        }
        if (!photoName || !albumName) {
            setError('Photo Name and Album Name are required.');
            return;
        }
        if (!isAlphanumeric(photoName)) {
            setError('Photo Name may only contain letters (a–z) and numbers (0–9).');
            return;
        }
        if (!isAlphanumeric(albumName)) {
            setError('Album Name may only contain letters (a–z) and numbers (0–9).');
            return;
        }
        if (!isValidFileType(file)) {
            setError('Only .jpg and .png files are allowed.');
            return;
        }

        setError('');
        // 2) Read as Base64
        const reader = new FileReader();
        reader.onloadend = async () => {
            const dataUrl = reader.result;
            if (typeof dataUrl !== 'string') {
                setError('Could not read file.');
                return;
            }

            const base64Data = dataUrl.split(',')[1];

            const payload = {
                name: photoName.trim(),
                album: albumName.trim(),
                fileType: file.type,
                base64Data: base64Data,
            };

            try {
                const res = await axios.post(`${API_URL}/photos`, payload, {
                    headers: { 'Content-Type': 'application/json' },
                });

                // Add photo to frontend state
                onAddPhoto({
                    id: res.data.id,
                    name: res.data.name,
                    album: res.data.album,
                    src: res.data.url,
                    createdAt: res.data.createdAt,
                });

                navigate('/albums');
            } catch (err) {
                console.error(err);
                setError('Upload failed. Please try again.');
            }
        };

        reader.readAsDataURL(file);
    };

    return (
        <div className="page">
            <h2>Upload a Star Photo</h2>
            <input
                type="file"
                accept=".jpg,.jpeg,.png"
                onChange={handleFileChange}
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
