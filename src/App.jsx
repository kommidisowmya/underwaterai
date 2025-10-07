// import React, { useState } from 'react';
// import ImageUploader from './components/ImageUploader';
// import QualityMetrics from './components/QualityMetrics';
// import ThreatDetector from './components/ThreatDetector';
// import ResultsPanel from './components/ResultsPanel';

// const App = () => {
//   const [originalImage, setOriginalImage] = useState('');
//   const [originalFile, setOriginalFile] = useState(null);
//   const [enhancementResult, setEnhancementResult] = useState(null);
//   const [threats, setThreats] = useState([]);
//   const [isProcessing, setIsProcessing] = useState(false);

//   const handleImageUpload = async (file) => {
//     setIsProcessing(true);
//     const imageUrl = URL.createObjectURL(file);
//     setOriginalImage(imageUrl);
//     setOriginalFile(file);

//     // Simulated enhancement
//     const result = await new Promise((resolve) =>
//       setTimeout(() => resolve({ enhancedImageUrl: imageUrl, metrics: { psnr: 28.5, ssim: 0.88, uiqm: 3.5 }, processingTime: 350 }), 1000)
//     );
//     setEnhancementResult(result);
//     setIsProcessing(false);
//   };

//   const handleThreatsDetected = (detectedThreats) => setThreats(detectedThreats);

//   const resetDashboard = () => {
//     setOriginalImage('');
//     setOriginalFile(null);
//     setEnhancementResult(null);
//     setThreats([]);
//     setIsProcessing(false);
//   };

//   return (
//     <div className="min-h-screen p-4">
//       <h1 className="text-2xl font-bold mb-4">Maritime Security AI System</h1>
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         <div className="space-y-6">
//           <ImageUploader onImageUpload={handleImageUpload} isProcessing={isProcessing} />
//           {enhancementResult && <QualityMetrics metrics={enhancementResult.metrics} processingTime={enhancementResult.processingTime} />}
//           {(originalImage || enhancementResult) && <button onClick={resetDashboard}>Process New Image</button>}
//         </div>

//         <div className="space-y-6">
//           {enhancementResult && originalFile && (
//             <ResultsPanel
//               originalImageUrl={originalImage}
//               enhancedImageUrl={enhancementResult.enhancedImageUrl}
//               fileName={originalFile.name}
//             />
//           )}
//         </div>

//         <div className="space-y-6">
//           {enhancementResult && (
//             <ThreatDetector imageUrl={enhancementResult.enhancedImageUrl} onThreatsDetected={handleThreatsDetected} />
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;
// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
// import ImageUploader from "./components/ImageUploader";
// import QualityMetrics from "./components/QualityMetrics";
// import ThreatDetector from "./components/ThreatDetector";
// import ResultsPanel from "./components/ResultsPanel";
// import LiveStream from "./pages/LiveStream";
// import Dashboard from "./pages/Dashboard";
// import Reports from "./pages/Reports";

// const Home = () => {
//   const [originalImage, setOriginalImage] = useState("");
//   const [originalFile, setOriginalFile] = useState(null);
//   const [enhancementResult, setEnhancementResult] = useState(null);
//   const [threats, setThreats] = useState([]);
//   const [isProcessing, setIsProcessing] = useState(false);

//   const handleImageUpload = async (file) => {
//     setIsProcessing(true);
//     const imageUrl = URL.createObjectURL(file);
//     setOriginalImage(imageUrl);
//     setOriginalFile(file);

//     // Simulated enhancement
//     const result = await new Promise((resolve) =>
//       setTimeout(
//         () =>
//           resolve({
//             enhancedImageUrl: imageUrl,
//             metrics: { psnr: 28.5, ssim: 0.88, uiqm: 3.5 },
//             processingTime: 350,
//           }),
//         1000
//       )
//     );
//     setEnhancementResult(result);
//     setIsProcessing(false);
//   };

//   const handleThreatsDetected = (detectedThreats) => setThreats(detectedThreats);

//   const resetDashboard = () => {
//     setOriginalImage("");
//     setOriginalFile(null);
//     setEnhancementResult(null);
//     setThreats([]);
//     setIsProcessing(false);
//   };

//   return (
//     <div className="min-h-screen p-4">
//       <h1 className="text-2xl font-bold mb-4">Maritime Security AI System</h1>
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* Left column */}
//         <div className="space-y-6">
//           <ImageUploader onImageUpload={handleImageUpload} isProcessing={isProcessing} />
//           {enhancementResult && (
//             <QualityMetrics
//               metrics={enhancementResult.metrics}
//               processingTime={enhancementResult.processingTime}
//             />
//           )}
//           {(originalImage || enhancementResult) && (
//             <button
//               onClick={resetDashboard}
//               className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
//             >
//               Process New Image
//             </button>
//           )}
//         </div>

//         {/* Middle column */}
//         <div className="space-y-6">
//           {enhancementResult && originalFile && (
//             <ResultsPanel
//               originalImageUrl={originalImage}
//               enhancedImageUrl={enhancementResult.enhancedImageUrl}
//               fileName={originalFile.name}
//             />
//           )}
//         </div>

//         {/* Right column */}
//         <div className="space-y-6">
//           {enhancementResult && (
//             <ThreatDetector
//               imageUrl={enhancementResult.enhancedImageUrl}
//               onThreatsDetected={handleThreatsDetected}
//             />
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// const App = () => {
//   return (
//     <Router>
//       {/* ✅ Navigation Bar */}
//       <div className="flex justify-between items-center bg-blue-900 text-white px-6 py-3">
//         <h1 className="text-lg font-semibold">Maritime Security AI System</h1>
//         <nav className="space-x-4">
//           <Link to="/" className="hover:underline">Home</Link>
//           <Link to="/live" className="hover:underline">Live Stream</Link>
//           <Link to="/dashboard" className="hover:underline">Dashboard</Link>
//           <Link to="/reports" className="hover:underline">Reports</Link>
//         </nav>
//       </div>

//       {/* ✅ Routes for all pages */}
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/live" element={<LiveStream />} />
//         <Route path="/dashboard" element={<Dashboard />} />
//         <Route path="/reports" element={<Reports />} />
//       </Routes>
//     </Router>
//   );
// };

// export default App;
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import LiveStream from "./pages/LiveStream";
import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";

const App = () => {
  return (
    <Router>
      {/* Navigation Bar */}
      <div className="flex justify-between items-center bg-blue-900 text-white px-6 py-3">
        <h1 className="text-lg font-semibold">Maritime Security AI System</h1>
        <nav className="space-x-4">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/live" className="hover:underline">Live Stream</Link>
          <Link to="/dashboard" className="hover:underline">Dashboard</Link>
          <Link to="/reports" className="hover:underline">Reports</Link>
        </nav>
      </div>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/live" element={<LiveStream />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </Router>
  );
};

export default App;
