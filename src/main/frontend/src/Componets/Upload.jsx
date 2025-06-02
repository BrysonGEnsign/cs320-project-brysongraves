import { useState } from 'react';
import { uploadData, getUrl } from 'aws-amplify/storage';
import { post } from 'aws-amplify/api';
import { v4 as uuidv4 } from 'uuid';
import './Upload.css';

const Upload = ({ onAddPhoto, user }) => {
    const [photoName, setPhotoName] = useState('');
    const [uploading, setUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [error, setError] = useState('');

    const isValidName = (name) => /^[a-zA-Z0-9]+$/.test(name);
    const isValidFileType = (file) => {
        const allowedExtensions = ['jpg', 'jpeg', 'png'];
        const ext = file.name.split('.').pop().toLowerCase();
        return allowedExtensions.includes(ext);
    };

    const savePhotoToDatabase = async (photoDetails) => {
        try {
            const response = await post({
                apiName: 'PhotoAPI',
                path: '/photos',
                options: {
                    body: {
                        id: photoDetails.id,
                        url: photoDetails.url,
                        title: photoDetails.title,
                        userId: user?.username || 'anonymous',
                        timestamp: new Date().toISOString()
                    }
                }
            });
            return response;
        } catch (error) {
            console.error('Error saving photo to database:', error);
            throw error;
        }
    };

    const handleFileUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        // Validate title and file type
        if (!isValidName(photoName)) {
            setError('Name must contain only letters and numbers (a-z, 0-9)');
            return;
        }

        if (!isValidFileType(file)) {
            setError('Only .jpg and .png files are allowed.');
            return;
        }

        try {
            setUploading(true);
            setError('');
            setUploadProgress(0);

            const photoId = uuidv4();
            const fileExtension = file.name.split('.').pop().toLowerCase();
            const key = `photos/${photoId}.${fileExtension}`;

            await uploadData({
                key: key,
                data: file,
                options: {
                    contentType: file.type,
                    accessLevel: 'public'
                }
            });


            const { url } = await getUrl({
                key: key,
                options: {
                    accessLevel: 'public',
                    validateObjectExistence: false
                }
            });

            const photoDetails = {
                id: photoId,
                url: url,
                title: photoName
            };

            await savePhotoToDatabase(photoDetails);
            onAddPhoto(photoDetails);

            setPhotoName('');
            event.target.value = '';
        } catch (error) {
            console.error('Upload error:', error);
            setError('Upload failed. Check the console for details.');
        } finally {
            setUploading(false);
            setUploadProgress(0);
        }
    };

    return (
        <div className="upload-container">
            <input
                type="text"
                placeholder="Photo Name (a-z, 0-9 only)"
                value={photoName}
                onChange={(e) => setPhotoName(e.target.value)}
                disabled={uploading}
                className="photo-name-input"
            />
            <label className="upload-button" htmlFor="file-upload">
                {uploading ? `Uploading... ${Math.round(uploadProgress)}%` : 'Upload Photo'}
                <input
                    id="file-upload"
                    type="file"
                    accept=".jpg,.jpeg,.png"
                    onChange={handleFileUpload}
                    disabled={uploading}
                    style={{ display: 'none' }}
                />
            </label>
            {error && <p className="error-message">{error}</p>}
        </div>
    );
};

export default Upload;
