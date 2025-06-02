import { useState } from 'react';
import { uploadData, getUrl } from 'aws-amplify/storage';
import { post } from 'aws-amplify/api';
import { v4 as uuidv4 } from 'uuid';
import './Upload.css';

const Upload = ({ onAddPhoto, user }) => {
    const [uploading, setUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);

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
                        userId: user.username,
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

        try {
            setUploading(true);
            setUploadProgress(0);

            // Generate a unique ID for the photo
            const photoId = uuidv4();
            const fileExtension = file.name.split('.').pop();
            const key = `photos/${user.username}/${photoId}.${fileExtension}`;

            // Upload to S3
            await uploadData({
                key: key,
                data: file,
                options: {
                    onProgress: ({ transferredBytes, totalBytes }) => {
                        const calculatedProgress = (transferredBytes / totalBytes) * 100;
                        setUploadProgress(calculatedProgress);
                    },
                    contentType: file.type
                }
            });

            // Get the URL of the uploaded file
            const { url } = await getUrl({
                key: key,
                options: {
                    validateObjectExistence: true
                }
            });

            // Save to DynamoDB through API
            await savePhotoToDatabase({
                id: photoId,
                url: url,
                title: file.name,
            });

            // Update UI through callback
            onAddPhoto({
                id: photoId,
                url: url,
                title: file.name
            });

            // Reset the file input
            event.target.value = '';
        } catch (error) {
            console.error('Error uploading file:', error);
            // Handle error (show error message to user)
        } finally {
            setUploading(false);
            setUploadProgress(0);
        }
    };

    return (
        <div className="upload-container">
            <label className="upload-button" htmlFor="file-upload">
                {uploading ? `Uploading... ${Math.round(uploadProgress)}%` : 'Upload Photo'}
                <input
                    id="file-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    disabled={uploading}
                    style={{ display: 'none' }}
                />
            </label>
        </div>
    );
};

export default Upload;