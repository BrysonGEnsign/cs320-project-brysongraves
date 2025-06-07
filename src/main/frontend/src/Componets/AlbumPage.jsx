// src/Componets/AlbumPage.jsx This is where I did the album page. Got rid of the photos though so now
// its just text stories that get stayed here.
import React, { useState, useEffect } from 'react';
import './Album.css';

// Base URL of your backend; VITE_API_URL should be set in .env
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export default function AlbumPage() {
    const [photos, setPhotos] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [tempTitle, setTempTitle] = useState('');
    const [tempBody, setTempBody] = useState('');

    // 1️⃣ Fetch all photo records on mount:
    useEffect(() => {
        fetch(`${API_BASE}/photos`)
            .then((r) => r.json())
            .then((data) => setPhotos(data))
            .catch((err) => console.error('Failed to load photos:', err));
    }, []);

    // 2️⃣ Delete a record:
    const deletePhoto = async (id) => {
        if (!window.confirm('Delete this record?')) return;
        try {
            const res = await fetch(`${API_BASE}/photos/${id}`, {
                method: 'DELETE'
            });
            if (res.ok) {
                setPhotos((prev) => prev.filter((p) => p.id !== id));
            } else {
                console.error('Delete failed with status', res.status);
            }
        } catch (e) {
            console.error('Delete request error:', e);
        }
    };

    // 3️⃣ Start editing (prefill fields)
    const startEdit = (photo) => {
        setEditingId(photo.id);
        setTempTitle(photo.title);
        setTempBody(photo.body);
    };

    // 4️⃣ Save edited record
    const saveEdit = async () => {
        if (editingId == null) return;
        try {
            const res = await fetch(`${API_BASE}/photos/${editingId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: tempTitle.trim(),
                    body: tempBody.trim()
                })
            });
            if (!res.ok) {
                console.error('Update failed:', res.status);
                return;
            }
            const updated = await res.json();
            setPhotos((prev) =>
                prev.map((p) => (p.id === updated.id ? updated : p))
            );
            setEditingId(null);
            setTempTitle('');
            setTempBody('');
        } catch (e) {
            console.error('Update request error:', e);
        }
    };

    return (
        <div className="album-page">
            <h2>Your Text Records</h2>

            <div className="album-grid">
                {photos.length === 0 ? (
                    <p style={{ color: 'white' }}>No records found.</p>
                ) : (
                    photos.map((photo) => (
                        <div key={photo.id} className="album-card">
                            {editingId === photo.id ? (
                                // ─── Editing Mode ───
                                <>
                                    <input
                                        type="text"
                                        value={tempTitle}
                                        onChange={(e) => setTempTitle(e.target.value)}
                                        placeholder="New title"
                                        style={{
                                            marginBottom: '0.5rem',
                                            width: '100%',
                                            padding: '6px',
                                        }}
                                    />
                                    <textarea
                                        value={tempBody}
                                        onChange={(e) => setTempBody(e.target.value)}
                                        placeholder="New body"
                                        rows={4}
                                        style={{
                                            marginBottom: '0.5rem',
                                            width: '100%',
                                            padding: '6px',
                                        }}
                                    />
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button onClick={saveEdit}>Save</button>
                                        <button
                                            onClick={() => {
                                                setEditingId(null);
                                                setTempTitle('');
                                                setTempBody('');
                                            }}
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </>
                            ) : (
                                // ─── View Mode ───
                                <>
                                    <h3 style={{ margin: 0, color: 'white' }}>{photo.title}</h3>
                                    <p style={{ color: 'white' }}>{photo.body}</p>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button onClick={() => startEdit(photo)}>Edit</button>
                                        <button onClick={() => deletePhoto(photo.id)}>Delete</button>
                                    </div>
                                </>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
