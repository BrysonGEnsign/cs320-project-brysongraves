// src/Componets/Upload.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../config.jsx';
import './Upload.css';

export default function Upload() {
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const API_BASE = API_URL;

    // A-Z, a-z, and 0-9 only (no spaces, no punctuation)
    const ALPHANUMERIC_REGEX = /^[A-Za-z0-9]+$/;

    const handleSubmit = async () => {
        // 1) Check that both fields are non-empty
        if (!title.trim() || !body.trim()) {
            setError('Both title and body are required.');
            return;
        }

        // 2) Validate against /^[A-Za-z0-9]+$/
        if (!ALPHANUMERIC_REGEX.test(title.trim())) {
            setError('Title may only contain letters (a–z, A–Z) and numbers (0–9).');
            return;
        }
        if (!ALPHANUMERIC_REGEX.test(body.trim())) {
            setError('Body may only contain letters (a–z, A–Z) and numbers (0–9).');
            return;
        }

        setError('');

        // 3) POST to /photos
        try {
            const res = await fetch(`${API_BASE}/photos`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: title.trim(),
                    body: body.trim(),
                }),
            });

            if (!res.ok) {
                setError(`Server returned an error: ${res.status}`);
                return;
            }

            // On success, redirect back to /albums
            navigate('/albums');
        } catch (e) {
            console.error('Upload error:', e);
            setError('Network error. Please try again.');
        }
    };

    return (
        <div className="page">
            <h2>Create a New Text Record</h2>
            <div className="upload-container">
                <input
                    type="text"
                    placeholder="Title (A-Z, 0-9 only)"
                    className="photo-name-input"
                    value={title}
                    onChange={(e) => {
                        setTitle(e.target.value);
                        setError('');
                    }}
                />

                <textarea
                    placeholder="Body (A-Z, 0-9 only)"
                    className="photo-name-input"
                    rows={4}
                    value={body}
                    onChange={(e) => {
                        setBody(e.target.value);
                        setError('');
                    }}
                ></textarea>

                {error && <p className="error-message">{error}</p>}

                <button className="upload-button" onClick={handleSubmit}>
                    Create
                </button>
            </div>
        </div>
    );
}
