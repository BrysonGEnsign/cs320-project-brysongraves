import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Upload({ onAddPhoto, user }) {
    const [file, setFile] = useState(null);
    const [photoName, setPhotoName] = useState('');
    const [albumName, setAlbumName] = useState('');
    const navigate = useNavigate();

    const handleUpload = () => {
        if (!file || !photoName || !albumName) return;

        const newPhoto = {
            src: URL.createObjectURL(file),
            name: photoName,
            album: albumName
        };

        onAddPhoto(newPhoto); // pass to parent
        navigate('/albums');
    };

    return (
        <div className="page">
            <h2>Upload a Star Photo</h2>
            <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
            <input type="text" placeholder="Photo Name" onChange={(e) => setPhotoName(e.target.value)} />
            <input type="text" placeholder="Album Name" onChange={(e) => setAlbumName(e.target.value)} />
            <button onClick={handleUpload}>Upload</button>
        </div>
    );
}
