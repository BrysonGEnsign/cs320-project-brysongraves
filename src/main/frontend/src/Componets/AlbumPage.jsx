// AlbumPage.jsx
import './Album.css';

export default function AlbumPage({ uploadedPhotos = [], onDeletePhoto }) {
    const defaultImages = [
        { src: '/assets/Stars1.png', name: 'Stars 1' },
        { src: '/assets/Stars2.png', name: 'Stars 2' },
        { src: '/assets/Stars3.png', name: 'Stars 3' },
    ];

    return (
        <div className="album-page">
            <h2>Your Star Album</h2>
            <div className="album-grid">
                {/* Default images (no delete) */}
                {defaultImages.map((photo, idx) => (
                    <div key={`default-${idx}`} className="album-card">
                        <img src={photo.src} alt={photo.name} className="album-photo" />
                        <p>{photo.name}</p>
                    </div>
                ))}

                {/* Show all uploaded photos with a delete button */}
                {uploadedPhotos.map((photo, idx) => (
                    <div key={`upload-${idx}`} className="album-card">
                        <img src={photo.src} alt={photo.name} className="album-photo" />
                        <p>{photo.name}</p>
                        {/* Always show delete now */}
                        <button onClick={() => onDeletePhoto(photo)}>🗑️ Delete</button>
                    </div>
                ))}
            </div>
        </div>
    );
}
