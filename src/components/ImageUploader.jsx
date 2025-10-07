import React from 'react';

const ImageUploader = ({ onImageUpload, isProcessing }) => {
    const handleDrop = (e) => {
        e.preventDefault();
        const files = Array.from(e.dataTransfer.files);
        const imageFile = files.find(file => file.type.startsWith('image/'));
        if (imageFile) onImageUpload(imageFile);
    };

    const handleFileInput = (e) => {
        const file = e.target.files?.[0];
        if (file) onImageUpload(file);
    };

    return (
        <div className="card p-6">
            <div 
                className="upload-zone"
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
            >
                <div className="text-4xl mb-4">📷 📤 🖼️</div>
                <h3 className="text-lg font-semibold mb-2">Upload Underwater Image</h3>
                <p className="text-sm text-gray-600 mb-4">
                    Drag and drop your underwater image here, or click to browse
                </p>
                <p className="text-xs text-gray-500 mb-4">
                    Supports: JPG, PNG, WebP • Max size: 10MB
                </p>
                <div className="flex gap-2 justify-center">
                    <button
                        className="btn btn-outline"
                        disabled={isProcessing}
                        onClick={() => document.getElementById('file-input').click()}
                    >
                        📤 Browse Files
                    </button>
                    <button className="btn btn-outline" disabled={isProcessing}>
                        📷 Camera Feed
                    </button>
                </div>
                <input
                    id="file-input"
                    type="file"
                    accept="image/*"
                    onChange={handleFileInput}
                    style={{ display: 'none' }}
                />
            </div>
        </div>
    );
};

export default ImageUploader;
