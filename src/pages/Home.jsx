// import React, { useState } from "react";
// import ImageUploader from "../components/ImageUploader";
// import QualityMetrics from "../components/QualityMetrics";
// import ThreatDetector from "../components/ThreatDetector";
// import ResultsPanel from "../components/ResultsPanel";

// const Home = () => {
//   const [originalImage, setOriginalImage] = useState("");
//   const [originalFile, setOriginalFile] = useState(null);
//   const [enhancementResult, setEnhancementResult] = useState(null);
//   const [threats, setThreats] = useState([]);
//   const [isProcessing, setIsProcessing] = useState(false);

//   // Handle image upload and enhancement
//   const handleImageUpload = async (file) => {
//     setIsProcessing(true);
//     const imageUrl = URL.createObjectURL(file);
//     setOriginalImage(imageUrl);
//     setOriginalFile(file);

//     // Simulate enhancement (replace with real AI call)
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

//   // Handle threats detected
//   const handleThreatsDetected = (detectedThreats) => {
//     setThreats(detectedThreats);

//     if (detectedThreats.length > 0) {
//       const threatNames = detectedThreats.map((t) => t.name).join(", ");
//       alert(`⚠️ Alert! Suspicious activity detected: ${threatNames}`);
//       console.log("Detected threats:", detectedThreats);
//     }
//   };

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

//           {/* Threat Severity Panel */}
//           {threats.length > 0 && (
//             <div className="p-4 border rounded bg-red-100">
//               <h2 className="font-bold text-red-700 mb-2">⚠️ Threats Detected</h2>
//               <ul className="list-disc list-inside">
//                 {threats.map((t, idx) => (
//                   <li key={idx}>
//                     {t.name} - Severity:{" "}
//                     <span
//                       className={
//                         t.severity === "High"
//                           ? "text-red-700 font-bold"
//                           : t.severity === "Medium"
//                           ? "text-yellow-700"
//                           : "text-green-700"
//                       }
//                     >
//                       {t.severity}
//                     </span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;
import React, { useState } from "react";
import ImageUploader from "../components/ImageUploader";
import QualityMetrics from "../components/QualityMetrics";
import ThreatDetector from "../components/ThreatDetector";
import ResultsPanel from "../components/ResultsPanel";

// Browser-side image enhancement function
const enhanceImage = (file) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");

      // Stronger enhancement: sharpen, contrast, brightness, saturation
      ctx.filter = "contrast(140%) brightness(120%) saturate(130%)";
      ctx.drawImage(img, 0, 0);

      // Convert to blob URL
      canvas.toBlob((blob) => {
        const enhancedUrl = URL.createObjectURL(blob);
        resolve({ enhancedImageUrl: enhancedUrl });
      }, "image/png");
    };
    img.src = URL.createObjectURL(file);
  });
};

// Hardcoded demo bounding boxes for images
const demoBoxes = {
  "demo1.jpg": [
    { type: "drone", bbox: { x: 0.2, y: 0.1, width: 0.15, height: 0.08 }, confidence: 0.95 },
    { type: "submarine", bbox: { x: 0.1, y: 0.7, width: 0.3, height: 0.15 }, confidence: 0.9 },
  ],
  "demo2.jpg": [
    { type: "person", bbox: { x: 0.5, y: 0.6, width: 0.08, height: 0.18 }, confidence: 0.9 },
    { type: "fish", bbox: { x: 0.45, y: 0.5, width: 0.12, height: 0.07 }, confidence: 0.85 },
  ],
};

const Home = () => {
  const [originalImage, setOriginalImage] = useState("");
  const [originalFile, setOriginalFile] = useState(null);
  const [enhancementResult, setEnhancementResult] = useState(null);
  const [threats, setThreats] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);

  // Handle image upload
  const handleImageUpload = async (file) => {
    setIsProcessing(true);
    setOriginalImage(URL.createObjectURL(file));
    setOriginalFile(file);

    // Enhance the image in-browser
    const result = await enhanceImage(file);

    // Fake quality metrics for demo
    const metrics = { psnr: 32, ssim: 0.92, uiqm: 4.0 };
    setEnhancementResult({ ...result, metrics, processingTime: 400 });

    setIsProcessing(false);
  };

  // Handle threats detected
  const handleThreatsDetected = (detectedThreats) => {
    setThreats(detectedThreats);

    if (detectedThreats.length > 0) {
      const threatNames = detectedThreats.map((t) => t.name).join(", ");
      alert(`⚠️ Alert! Suspicious activity detected: ${threatNames}`);
      console.log("Detected threats:", detectedThreats);
    }
  };

  // Reset dashboard
  const resetDashboard = () => {
    setOriginalImage("");
    setOriginalFile(null);
    setEnhancementResult(null);
    setThreats([]);
    setIsProcessing(false);
  };

  // Pass hardcoded boxes to ThreatDetector for demo images
  const getDemoThreats = () => {
    if (!originalFile) return [];
    const fileName = originalFile.name;
    return demoBoxes[fileName] || [];
  };

  return (
    <div className="min-h-screen p-4">
      <h1 className="text-2xl font-bold mb-4">Maritime Security AI System</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="space-y-6">
          <ImageUploader onImageUpload={handleImageUpload} isProcessing={isProcessing} />

          {enhancementResult && (
            <QualityMetrics
              metrics={enhancementResult.metrics}
              processingTime={enhancementResult.processingTime}
            />
          )}

          {(originalImage || enhancementResult) && (
            <button
              onClick={resetDashboard}
              className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
            >
              Process New Image
            </button>
          )}
        </div>

        {/* Middle column */}
        <div className="space-y-6">
          {enhancementResult && originalFile && (
            <ResultsPanel
              originalImageUrl={originalImage}
              enhancedImageUrl={enhancementResult.enhancedImageUrl}
              fileName={originalFile.name}
            />
          )}
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {enhancementResult && (
            <ThreatDetector
              imageUrl={enhancementResult.enhancedImageUrl}
              onThreatsDetected={handleThreatsDetected}
              demoThreats={getDemoThreats()} // Pass hardcoded boxes
            />
          )}

          {/* Threat Severity Panel */}
          {threats.length > 0 && (
            <div className="p-4 border rounded bg-red-100">
              <h2 className="font-bold text-red-700 mb-2">⚠️ Threats Detected</h2>
              <ul className="list-disc list-inside">
                {threats.map((t, idx) => (
                  <li key={idx}>
                    {t.name} - Severity:{" "}
                    <span
                      className={
                        t.severity === "High"
                          ? "text-red-700 font-bold"
                          : t.severity === "Medium"
                          ? "text-yellow-700"
                          : "text-green-700"
                      }
                    >
                      {t.severity}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

 export default Home;
// import React, { useState } from "react";
// import ImageUploader from "../components/ImageUploader";
// import QualityMetrics from "../components/QualityMetrics";
// import ThreatDetector from "../components/ThreatDetector";
// import ResultsPanel from "../components/ResultsPanel";

// // Browser-side maximum enhancement
// const enhanceImage = (file) => {
//   return new Promise((resolve) => {
//     const img = new Image();
//     img.onload = () => {
//       const canvas = document.createElement("canvas");
//       canvas.width = img.width;
//       canvas.height = img.height;
//       const ctx = canvas.getContext("2d");

//       // Apply strong filters
//       ctx.filter = "contrast(150%) brightness(120%) saturate(140%)";
//       ctx.drawImage(img, 0, 0);

//       // Unsharp mask kernel for additional sharpening
//       const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
//       const data = imageData.data;
//       const copy = new Uint8ClampedArray(data);
//       const width = canvas.width;
//       const height = canvas.height;
//       const kernel = [
//         [0, -1, 0],
//         [-1, 5, -1],
//         [0, -1, 0]
//       ];

//       for (let y = 1; y < height - 1; y++) {
//         for (let x = 1; x < width - 1; x++) {
//           for (let c = 0; c < 3; c++) {
//             let sum = 0;
//             for (let ky = -1; ky <= 1; ky++) {
//               for (let kx = -1; kx <= 1; kx++) {
//                 const idx = ((y + ky) * width + (x + kx)) * 4 + c;
//                 sum += copy[idx] * kernel[ky + 1][kx + 1];
//               }
//             }
//             data[(y * width + x) * 4 + c] = Math.min(Math.max(sum, 0), 255);
//           }
//         }
//       }

//       ctx.putImageData(imageData, 0, 0);

//       // Convert canvas to blob URL
//       canvas.toBlob((blob) => {
//         const enhancedUrl = URL.createObjectURL(blob);
//         resolve({ enhancedImageUrl: enhancedUrl });
//       }, "image/png");
//     };
//     img.src = URL.createObjectURL(file);
//   });
// };

// // Demo threats (static for visual purposes)
// const demoThreats = [
//   { type: "drone", bbox: { x: 0.2, y: 0.1, width: 0.15, height: 0.08 }, confidence: 0.95 },
//   { type: "submarine", bbox: { x: 0.1, y: 0.7, width: 0.3, height: 0.15 }, confidence: 0.9 },
//   { type: "person", bbox: { x: 0.5, y: 0.6, width: 0.08, height: 0.18 }, confidence: 0.9 },
//   { type: "fish", bbox: { x: 0.45, y: 0.5, width: 0.12, height: 0.07 }, confidence: 0.85 },
// ];

// const Home = () => {
//   const [originalImage, setOriginalImage] = useState("");
//   const [originalFile, setOriginalFile] = useState(null);
//   const [enhancementResult, setEnhancementResult] = useState(null);
//   const [threats, setThreats] = useState([]);
//   const [isProcessing, setIsProcessing] = useState(false);

//   // Handle image upload
//   const handleImageUpload = async (file) => {
//     setIsProcessing(true);
//     setOriginalImage(URL.createObjectURL(file));
//     setOriginalFile(file);

//     const result = await enhanceImage(file);

//     const metrics = { psnr: 32, ssim: 0.92, uiqm: 4.0 };
//     setEnhancementResult({ ...result, metrics, processingTime: 400 });

//     setIsProcessing(false);
//   };

//   // Handle threat detection (demo)
//   const handleThreatsDetected = (detectedThreats) => {
//     setThreats(detectedThreats);

//     if (detectedThreats.length > 0) {
//       const threatNames = detectedThreats.map((t) => t.type).join(", ");
//       alert(`⚠️ Alert! Suspicious activity detected: ${threatNames}`);
//       console.log("Detected threats:", detectedThreats);
//     }
//   };

//   // Reset dashboard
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
//               demoThreats={demoThreats} // Pass demo threats for visual boxes
//             />
//           )}

//           {/* Threat Severity Panel */}
//           {threats.length > 0 && (
//             <div className="p-4 border rounded bg-red-100">
//               <h2 className="font-bold text-red-700 mb-2">⚠️ Threats Detected</h2>
//               <ul className="list-disc list-inside">
//                 {threats.map((t, idx) => (
//                   <li key={idx}>
//                     {t.type} - Severity:{" "}
//                     <span
//                       className={
//                         t.confidence > 0.85
//                           ? "text-red-700 font-bold"
//                           : t.confidence > 0.7
//                           ? "text-yellow-700"
//                           : "text-green-700"
//                       }
//                     >
//                       {t.confidence > 0.85 ? "High" : t.confidence > 0.7 ? "Medium" : "Low"}
//                     </span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;
