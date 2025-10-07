import React, { useState } from 'react';

const ResultsPanel = ({ originalImageUrl, enhancedImageUrl, fileName }) => {
  const [activeTab, setActiveTab] = useState('enhanced');

  const downloadImage = (imageUrl, suffix) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `${fileName.split('.')[0]}_${suffix}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-4 border rounded-lg bg-white shadow-sm">
      <div className="flex justify-between mb-4">
        <h3 className="font-semibold">Enhancement Results</h3>
        <button onClick={() => downloadImage(enhancedImageUrl, 'enhanced')} className="px-3 py-1 border rounded hover:bg-gray-100">
          Download
        </button>
      </div>

      <div className="flex gap-2 mb-4">
        <button onClick={() => setActiveTab('original')} className={`px-3 py-1 border rounded ${activeTab === 'original' ? 'bg-blue-500 text-white' : ''}`}>Original</button>
        <button onClick={() => setActiveTab('enhanced')} className={`px-3 py-1 border rounded ${activeTab === 'enhanced' ? 'bg-blue-500 text-white' : ''}`}>Enhanced</button>
      </div>

      {activeTab === 'original' && <img src={originalImageUrl} alt="Original" className="w-full border rounded" />}
      {activeTab === 'enhanced' && <img src={enhancedImageUrl} alt="Enhanced" className="w-full border rounded" />}
    </div>
  );
};

export default ResultsPanel;
