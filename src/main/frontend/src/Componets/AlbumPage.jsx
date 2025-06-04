// AlbumPage.jsx
import { useState } from 'react';
import './Album.css';

export default function AlbumPage({
                                      uploadedPhotos = [],
                                      onDeletePhoto,
                                      onUpdatePhotoName,  // <-- new prop
                                  }) {
    const defaultImages = [
        { src: '/assets/Stars1.png', name: 'Stars 1' },
        { src: '/assets/Stars2.png', name: 'Stars 2' },
        { src: '/assets/Stars3.png', name: 'Stars 3' },
    ];


    const [editingIndex, setEditingIndex] = useState(null);
    const [tempName, setTempName] = useState('');

    return (
        <div className="album-page">
            <h2>Your Star Album</h2>
            <div className="album-grid">
                {/* 1) Default images (no edit/delete) */}
                {defaultImages.map((photo, idx) => (
                    <div key={`default-${idx}`} className="album-card">
                        <img src={photo.src} alt={photo.name} className="album-photo" />
                        <p>{photo.name}</p>
                    </div>
                ))}

                {/* 2) Uploaded photos with Edit/Save/Cancel/Delete */}
                {uploadedPhotos.map((photo, idx) => (
                    <div key={`upload-${idx}`} className="album-card">
                        <img src={photo.src} alt={photo.name} className="album-photo" />

                        {editingIndex === idx ? (
                            /* --- Editing mode: show text input + Save/Cancel buttons --- */
                            <>
                                <input
                                    type="text"
                                    value={tempName}
                                    onChange={(e) => setTempName(e.target.value)}
                                    style={{ marginBottom: '0.5rem' }}
                                />
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <button
                                        onClick={() => {
                                            // Call the callback to update the photo’s name in parent state:
                                            onUpdatePhotoName(idx, tempName.trim());
                                            setEditingIndex(null);
                                        }}
                                    >
                                        Save
                                    </button>
                                    <button
                                        onClick={() => {
                                            setEditingIndex(null);
                                        }}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </>
                        ) : (
                            /* --- View mode: show name + Edit/Delete buttons --- */
                            <>
                                <p>{photo.name}</p>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <button
                                        onClick={() => {
                                            setEditingIndex(idx);
                                            setTempName(photo.name);
                                        }}
                                    >
                                        Edit
                                    </button>
                                    <button onClick={() => onDeletePhoto(photo)}>🗑️ Delete</button>
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
